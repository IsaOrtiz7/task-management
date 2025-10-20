import { 
  Controller, 
  Get, 
  Post, 
  Body, 
  Patch, 
  Param, 
  Delete,
  UseGuards,
  Request,
} from '@nestjs/common';
import { 
  ApiTags, 
  ApiOperation, 
  ApiResponse, 
  ApiBearerAuth,
  ApiParam,
} from '@nestjs/swagger';
import { TasksService } from './tasks.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@ApiTags('tasks')
@ApiBearerAuth('JWT-auth')
@Controller('tasks')
@UseGuards(JwtAuthGuard)
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Post()
  @ApiOperation({ 
    summary: 'Crear nueva tarea',
    description: 'Crea una tarea asociada al usuario autenticado',
  })
  @ApiResponse({ 
    status: 201, 
    description: 'Tarea creada exitosamente',
  })
  @ApiResponse({ 
    status: 401, 
    description: 'No autorizado - Token JWT inválido o faltante',
  })
  create(@Body() createTaskDto: CreateTaskDto, @Request() req) {
    return this.tasksService.create(createTaskDto, req.user.userId);
  }

  @Get()
  @ApiOperation({ 
    summary: 'Listar todas las tareas',
    description: 'Obtiene todas las tareas del usuario autenticado',
  })
  @ApiResponse({ 
    status: 200, 
    description: 'Lista de tareas obtenida exitosamente',
  })
  @ApiResponse({ 
    status: 401, 
    description: 'No autorizado',
  })
  findAll(@Request() req) {
    return this.tasksService.findAll(req.user.userId);
  }

  @Get(':id')
  @ApiOperation({ 
    summary: 'Obtener una tarea específica',
    description: 'Obtiene los detalles de una tarea por su ID',
  })
  @ApiParam({ 
    name: 'id', 
    description: 'ID de la tarea',
    example: '67xxxxx',
  })
  @ApiResponse({ 
    status: 200, 
    description: 'Tarea encontrada',
  })
  @ApiResponse({ 
    status: 404, 
    description: 'Tarea no encontrada',
  })
  @ApiResponse({ 
    status: 401, 
    description: 'No autorizado',
  })
  findOne(@Param('id') id: string, @Request() req) {
    return this.tasksService.findOne(id, req.user.userId);
  }

  @Patch(':id')
  @ApiOperation({ 
    summary: 'Actualizar una tarea',
    description: 'Actualiza los campos de una tarea existente',
  })
  @ApiParam({ 
    name: 'id', 
    description: 'ID de la tarea',
    example: '67xxxxx',
  })
  @ApiResponse({ 
    status: 200, 
    description: 'Tarea actualizada exitosamente',
  })
  @ApiResponse({ 
    status: 404, 
    description: 'Tarea no encontrada',
  })
  @ApiResponse({ 
    status: 401, 
    description: 'No autorizado',
  })
  update(
    @Param('id') id: string, 
    @Body() updateTaskDto: UpdateTaskDto,
    @Request() req,
  ) {
    return this.tasksService.update(id, updateTaskDto, req.user.userId);
  }

  @Delete(':id')
  @ApiOperation({ 
    summary: 'Eliminar una tarea',
    description: 'Elimina permanentemente una tarea',
  })
  @ApiParam({ 
    name: 'id', 
    description: 'ID de la tarea',
    example: '67xxxxx',
  })
  @ApiResponse({ 
    status: 200, 
    description: 'Tarea eliminada exitosamente',
  })
  @ApiResponse({ 
    status: 404, 
    description: 'Tarea no encontrada',
  })
  @ApiResponse({ 
    status: 401, 
    description: 'No autorizado',
  })
  remove(@Param('id') id: string, @Request() req) {
    return this.tasksService.remove(id, req.user.userId);
  }
}
