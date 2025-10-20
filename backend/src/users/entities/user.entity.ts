import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

// Esto es como crear una migración en Laravel
@Schema({ timestamps: true }) // Agrega createdAt y updatedAt automáticamente
export class User extends Document {
  @Prop({ required: true })
  name: string;

  @Prop({ required: true, unique: true })
  email: string;

  @Prop({ required: true })
  password: string;
}

// Esto genera el schema de Mongoose (como compilar la migración)
export const UserSchema = SchemaFactory.createForClass(User);
