import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

@Schema()
export class Student {
  @Prop()
  name: string;

  @Prop({
    unique: true,
  })
  email: string;
}

export const StudentSchema = SchemaFactory.createForClass(Student);
