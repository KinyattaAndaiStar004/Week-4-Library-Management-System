import { Module } from '@nestjs/common';

import { AuthModule } from '../auth/auth.module.js';
import { BooksController } from './books.controller.js';
import { BooksService } from './books.service.js';

import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';
import { RolesGuard } from '../auth/roles.guard.js';

@Module({
  imports: [AuthModule],
  controllers: [BooksController],
  providers: [
    BooksService,
    JwtAuthGuard,
    RolesGuard,
  ],
})
export class BooksModule {}
