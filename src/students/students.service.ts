import { BadRequestException, Injectable } from '@nestjs/common';

import { InjectModel } from '@nestjs/mongoose';

import { Model } from 'mongoose';

import { Student } from './schemas/student.schema';

@Injectable()
export class StudentsService {
  constructor(
    @InjectModel(Student.name)
    private studentModel: Model<Student>,
  ) {}

  async create(dto: any) {
    const existingStudent = await this.studentModel.findOne({
      email: dto.email,
    });

    if (existingStudent) {
      throw new BadRequestException('Student with this email already exists');
    }

    return this.studentModel.create(dto);
  }

  async findAll() {
    return this.studentModel.find();
  }
}
