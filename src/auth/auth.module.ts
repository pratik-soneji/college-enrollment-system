import { Module } from '@nestjs/common';

import { MongooseModule } from '@nestjs/mongoose';

import { JwtModule } from '@nestjs/jwt';

import { AuthController } from './auth.controller';

import { AuthService } from './auth.service';
import { JwtGuard } from './jwt.guard';
import { Admin, AdminSchema } from './schemas/admin-schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      {
        name: Admin.name,
        schema: AdminSchema,
      },
    ]),

    JwtModule.register({
      secret: 'hellothisissecret',
      signOptions: {
        expiresIn: '1d',
      },
    }),
  ],

  controllers: [AuthController],

  providers: [AuthService, JwtGuard],

  exports: [JwtModule, JwtGuard],
})
export class AuthModule {}
