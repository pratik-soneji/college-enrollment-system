import { Body, Controller, Get, Post } from '@nestjs/common';

import { CoursesService } from './courses.service';
import { CreateCourseDto } from './dto/create-course-dto';
import { UseGuards } from '@nestjs/common';

import { JwtGuard } from '../auth/jwt.guard';
import { ApiBearerAuth } from '@nestjs/swagger';

@ApiBearerAuth()
@Controller('courses')
export class CoursesController {
  constructor(private readonly coursesService: CoursesService) {}

  @UseGuards(JwtGuard)
  @Post()
  create(
    @Body()
    dto: CreateCourseDto,
  ) {
    return this.coursesService.create(dto);
  }
  @UseGuards(JwtGuard)
  @Get()
  findAll() {
    return this.coursesService.findAll();
  }
}
