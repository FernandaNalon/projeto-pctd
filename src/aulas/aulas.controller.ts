import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { AulasService } from './aulas.service';
import { CreateAulaDto } from './dto/create-aula.dto';
import { UpdateAulaDto } from './dto/update-aula.dto';

@Controller('aulas')
export class AulasController {
  constructor(private readonly aulasService: AulasService) {}

  @Get()
  listar() {
    return this.aulasService.listar();
  }

  @Get(':id')
  buscarPorId(@Param('id') id: string) {
    return this.aulasService.buscarPorId(id);
  }

  @Post()
  criar(@Body() dados: CreateAulaDto) {
    return this.aulasService.criar(dados);
  }

  @Put(':id')
  atualizar(@Param('id') id: string, @Body() dados: UpdateAulaDto) {
    return this.aulasService.atualizar(id, dados);
  }

  @Delete(':id')
  remover(@Param('id') id: string) {
    return this.aulasService.remover(id);
  }
}