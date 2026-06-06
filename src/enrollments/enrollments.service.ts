import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { InjectModel } from '@nestjs/mongoose';

import { Model } from 'mongoose';

import { Enrollment } from './schemas/enrollment.schema';

import { Course } from '../courses/schemas/course.schema';

@Injectable()
export class EnrollmentsService {
  constructor(
    @InjectModel(Enrollment.name)
    private enrollmentModel: Model<Enrollment>,

    @InjectModel(Course.name)
    private courseModel: Model<Course>,
  ) {}

  async enroll(dto: any) {
    const { studentId, courseId } = dto;

    const existing = await this.enrollmentModel.findOne({
      studentId,
      courseId,
    });

    if (existing) {
      throw new BadRequestException('Student already enrolled');
    }

    const course = await this.courseModel.findById(courseId);

    if (!course) {
      throw new NotFoundException('Course not found');
    }

    const count = await this.enrollmentModel.countDocuments({
      courseId,
    });

    if (count >= course.capacity) {
      throw new BadRequestException('Course Full');
    }

    return this.enrollmentModel.create(dto);
  }
}
