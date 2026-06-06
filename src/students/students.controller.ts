import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';

import { ApiBearerAuth } from '@nestjs/swagger';
import { JwtGuard } from '../auth/jwt.guard';
import { CreateStudentDto } from './dto/craete-student.dto';
import { StudentsService } from './students.service';

@ApiBearerAuth()
@UseGuards(JwtGuard)
@Controller('students')
export class StudentsController {
  constructor(private readonly studentsService: StudentsService) {}

  @Post()
  create(
    @Body()
    dto: CreateStudentDto,
  ) {
    return this.studentsService.create(dto);
  }

  @Get()
  findAll() {
    return this.studentsService.findAll();
  }
}
