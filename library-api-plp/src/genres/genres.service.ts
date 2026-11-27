import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';

import { Prisma } from '@prisma/client';

import { PrismaService } from '../prisma/prisma.service.js';
import { CreateGenreDto } from './dto/create-genre.dto.js';
import { UpdateGenreDto } from './dto/update-genre.dto.js';

@Injectable()
export class GenresService {
  constructor(private readonly prisma: PrismaService) {}

  // Create a genre
  async create(createGenreDto: CreateGenreDto) {
    try {
      return await this.prisma.genre.create({
        data: createGenreDto,
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        throw new ConflictException(
          'A genre with this name already exists.',
        );
      }

      throw error;
    }
  }

  // Retrieve all genres
  async findAll() {
    return this.prisma.genre.findMany({
      include: {
        _count: {
          select: {
            books: true,
          },
        },
      },
      orderBy: {
        id: 'asc',
      },
    });
  }

  // Retrieve one genre
  async findOne(id: number) {
    const genre = await this.prisma.genre.findUnique({
      where: { id },
      include: {
        books: true,
      },
    });

    if (!genre) {
      throw new NotFoundException(
        `Genre with ID ${id} not found.`,
      );
    }

    return genre;
  }

  // Update a genre
  async update(id: number, updateGenreDto: UpdateGenreDto) {
    try {
      return await this.prisma.genre.update({
        where: { id },
        data: updateGenreDto,
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError
      ) {
        if (error.code === 'P2025') {
          throw new NotFoundException(
            `Genre with ID ${id} not found.`,
          );
        }

        if (error.code === 'P2002') {
          throw new ConflictException(
            'A genre with this name already exists.',
          );
        }
      }

      throw error;
    }
  }

  // Delete a genre
  
  // Delete a genre
  async remove(id: number) {
    // First, check whether the genre exists
    const genre = await this.prisma.genre.findUnique({
      where: { id },
      include: {
        _count: {
          select: {
            books: true,
          },
        },
      },
    });

    if (!genre) {
      throw new NotFoundException(
        `Genre with ID ${id} not found.`,
      );
    }

    // Prevent deletion if the genre has associated books
    if (genre._count.books > 0) {
      throw new ConflictException(
        'Cannot delete this genre because it has associated books.',
      );
    }

    // Delete only when no books are associated
    return this.prisma.genre.delete({
      where: { id },
    });
  }

}