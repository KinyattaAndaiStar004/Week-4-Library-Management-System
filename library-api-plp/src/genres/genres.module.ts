import { Module } from '@nestjs/common';

import { AuthModule } from '../auth/auth.module.js';
import { GenresController } from './genres.controller.js';
import { GenresService } from './genres.service.js';

import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';
import { RolesGuard } from '../auth/roles.guard.js';

@Module({
  imports: [AuthModule],
  controllers: [GenresController],
  providers: [
    GenresService,
    JwtAuthGuard,
    RolesGuard,
  ],
})
export class GenresModule {}