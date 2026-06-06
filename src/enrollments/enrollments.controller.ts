import { Body, Controller, Post } from '@nestjs/common';

import { EnrollmentsService } from './enrollments.service';

import { CreateEnrollmentDto } from './dto/create-enrollment.dto';

@Controller('enrollments')
export class EnrollmentsController {
  constructor(private readonly enrollmentsService: EnrollmentsService) {}

  @Post()
  enroll(
    @Body()
    dto: CreateEnrollmentDto,
  ) {
    return this.enrollmentsService.enroll(dto);
  }
}
