import {
  IsString,
  IsInt,
  IsNotEmpty,
  MinLength,
  MaxLength,
  Min,
  Max,
} from 'class-validator';

export class CreateBookDto {
  @IsString()
  @IsNotEmpty()
  @MinLength(2)
  @MaxLength(200)
  title: string;

  @IsString()
  @IsNotEmpty()
  @MinLength(2)
  @MaxLength(150)
  author: string;

  @IsString()
  @IsNotEmpty()
  @MinLength(10)
  @MaxLength(20)
  isbn: string;

  @IsInt()
  @Min(1000)
  @Max(2100)
  publishedYear: number;

  @IsInt()
  @Min(1)
  genreId: number;

  @IsInt()
  @Min(1)
  totalCopies: number;
}
