import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
@Schema()
export class Enrollment {
  @Prop()
  studentId: string;

  @Prop()
  courseId: string;
}
export const EnrollmentSchema = SchemaFactory.createForClass(Enrollment);
