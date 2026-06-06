import { BadRequestException, Injectable, UnauthorizedException } from '@nestjs/common';

import { InjectModel } from '@nestjs/mongoose';

import { JwtService } from '@nestjs/jwt';

import { Model } from 'mongoose';

import { Admin } from './schemas/admin-schema';

import bcrypt from 'bcrypt';
@Injectable()
export class AuthService {
  constructor(
    @InjectModel(Admin.name)
    private adminModel: Model<Admin>,

    private jwtService: JwtService,
  ) {}

  async register() {
    const existingAdmin = await this.adminModel.findOne({
      username: 'admin',
    });

    if (existingAdmin) {
      throw new BadRequestException('Admin already exists');
    }

    const hashedPassword = await bcrypt.hash('admin123', 10);

    return this.adminModel.create({
      username: 'admin',
      password: hashedPassword,
    });
  }

  async login(dto: any) {
    const admin = await this.adminModel.findOne({
      username: dto.username,
    });

    if (!admin) {
      throw new UnauthorizedException('Invalid Credentials');
    }

    const match = await bcrypt.compare(dto.password, admin.password);

    if (!match) {
      throw new UnauthorizedException('Invalid Credentials');
    }

    const token = this.jwtService.sign({
      adminId: admin._id,
    });

    return {
      access_token: token,
    };
  }
}
