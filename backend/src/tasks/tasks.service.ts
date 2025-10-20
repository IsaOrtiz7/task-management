import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { Task } from './entities/task.entity';

@Injectable()
export class TasksService {
  constructor(
    @InjectModel(Task.name) private taskModel: Model<Task>,
  ) {}

  async create(createTaskDto: CreateTaskDto, userId: string): Promise<Task> {
    const newTask = new this.taskModel({
      ...createTaskDto,
      userId: new Types.ObjectId(userId),
    });
    return newTask.save();
  }

  async findAll(userId: string): Promise<Task[]> {
    return this.taskModel
      .find({ userId: new Types.ObjectId(userId) })
      .sort({ createdAt: -1 })
      .exec();
  }

  async findOne(id: string, userId: string): Promise<Task> {
    // Buscar la tarea Y verificar que pertenezca al usuario en una sola query
    const task = await this.taskModel.findOne({
      _id: id,
      userId: new Types.ObjectId(userId)
    }).exec();

    if (!task) {
      throw new NotFoundException('Tarea no encontrada');
    }

    return task;
  }

  async update(id: string, updateTaskDto: UpdateTaskDto, userId: string): Promise<Task> {
    // Buscar y actualizar en una sola operación
    const task = await this.taskModel.findOneAndUpdate(
      {
        _id: id,
        userId: new Types.ObjectId(userId)
      },
      updateTaskDto,
      { new: true }  // Retorna el documento actualizado
    ).exec();

    if (!task) {
      throw new NotFoundException('Tarea no encontrada');
    }

    return task;
  }

  async remove(id: string, userId: string): Promise<void> {
    const result = await this.taskModel.findOneAndDelete({
      _id: id,
      userId: new Types.ObjectId(userId)
    }).exec();

    if (!result) {
      throw new NotFoundException('Tarea no encontrada');
    }
  }
}
