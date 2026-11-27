import {
  Injectable,
  NotFoundException,
  ConflictException,
  BadRequestException,
} from '@nestjs/common';

import { Prisma } from '@prisma/client';

import { PrismaService } from '../prisma/prisma.service.js';
import { CreateBookDto } from './dto/create-book.dto.js';
import { UpdateBookDto } from './dto/update-book.dto.js';
import { FindBooksQueryDto } from './dto/find-books-query.dto.js';

@Injectable()
export class BooksService {
  constructor(private readonly prisma: PrismaService) {}

  // Create a book
  async create(createBookDto: CreateBookDto) {
    try {
      return await this.prisma.book.create({
        data: createBookDto,
        include: {
          genre: true,
        },
      });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === 'P2002') {
          throw new ConflictException('A book with this ISBN already exists.');
        }

        if (error.code === 'P2003') {
          throw new BadRequestException('The specified genre does not exist.');
        }
      }

      throw error;
    }
  }

  // Retrieve books with search, genre filtering and pagination
  async findAll(query: FindBooksQueryDto) {
    const where: Prisma.BookWhereInput = {};

    // Support both search and the older q parameter
    const searchTerm = query.search ?? query.q;

    if (searchTerm) {
      where.OR = [
        {
          title: {
            contains: searchTerm,
            mode: 'insensitive',
          },
        },
        {
          author: {
            contains: searchTerm,
            mode: 'insensitive',
          },
        },
      ];
    }

    if (query.genreId !== undefined) {
      where.genreId = query.genreId;
    }

    // Calculate how many records to skip
    const page = query.page ?? 1;
    const limit = query.limit ?? 10;
    const skip = (page - 1) * limit;

    // Fetch books and count matching records
    const [books, total] = await this.prisma.$transaction([
      this.prisma.book.findMany({
        where,
        include: {
          genre: true,
        },
        orderBy: {
          id: 'asc',
        },
        skip,
        take: limit,
      }),
      this.prisma.book.count({ where }),
    ]);

    return {
      data: books,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  // Retrieve one book
  async findOne(id: number) {
    const book = await this.prisma.book.findUnique({
      where: { id },
      include: {
        genre: true,
      },
    });

    if (!book) {
      throw new NotFoundException(`Book with ID ${id} not found.`);
    }

    return book;
  }

  // Update a book
  async update(id: number, updateBookDto: UpdateBookDto) {
    try {
      return await this.prisma.book.update({
        where: { id },
        data: updateBookDto,
        include: {
          genre: true,
        },
      });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === 'P2025') {
          throw new NotFoundException(`Book with ID ${id} not found.`);
        }

        if (error.code === 'P2002') {
          throw new ConflictException('A book with this ISBN already exists.');
        }

        if (error.code === 'P2003') {
          throw new BadRequestException('The specified genre does not exist.');
        }
      }

      throw error;
    }
  }

  // Delete a book
  async remove(id: number) {
    try {
      return await this.prisma.book.delete({
        where: { id },
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2025'
      ) {
        throw new NotFoundException(`Book with ID ${id} not found.`);
      }

      throw error;
    }
  }
}
