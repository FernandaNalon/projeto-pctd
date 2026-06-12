import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { TurmasService } from './turmas.service';
import { CreateTurmaDto } from './dto/create-turma.dto';
import { UpdateTurmaDto } from './dto/update-turma.dto';

@Controller('turmas')
export class TurmasController {
  constructor(private readonly turmasService: TurmasService) {}

  @Get()
  listar() {
    return this.turmasService.listar();
  }

  @Get(':id')
  buscarPorId(@Param('id') id: string) {
    return this.turmasService.buscarPorId(id);
  }

  @Post()
  criar(@Body() dados: CreateTurmaDto) {
    return this.turmasService.criar(dados);
  }

  @Put(':id')
  atualizar(@Param('id') id: string, @Body() dados: UpdateTurmaDto) {
    return this.turmasService.atualizar(id, dados);
  }

  @Delete(':id')
  remover(@Param('id') id: string) {
    return this.turmasService.remover(id);
  }
}