import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { DocentesService } from './docentes.service';
import { CreateDocenteDto } from './dto/create-docente.dto';
import { UpdateDocenteDto } from './dto/update-docente.dto';

@Controller('docentes')
export class DocentesController {
  constructor(private readonly docentesService: DocentesService) {}

  @Get()
  listar() {
    return this.docentesService.listar();
  }

  @Get(':id')
  buscarPorId(@Param('id') id: string) {
    return this.docentesService.buscarPorId(id);
  }

  @Post()
  criar(@Body() dados: CreateDocenteDto) {
    return this.docentesService.criar(dados);
  }

  @Put(':id')
  atualizar(
    @Param('id') id: string,
    @Body() dados: UpdateDocenteDto,
  ) {
    return this.docentesService.atualizar(id, dados);
  }

  @Delete(':id')
  remover(@Param('id') id: string) {
    return this.docentesService.remover(id);
  }
}