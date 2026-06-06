import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
@Schema()
export class Course {
  @Prop()
  title: string;

  @Prop()
  description: string;

  @Prop()
  capacity: number;
}
export const CourseSchema = SchemaFactory.createForClass(Course);
