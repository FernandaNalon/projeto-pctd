import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { UnidadesCurricularesService } from './unidades-curriculares.service';
import { CreateUnidadeCurricularDto } from './dto/create-unidade-curricular.dto';
import { UpdateUnidadeCurricularDto } from './dto/update-unidade-curricular.dto';

@Controller('unidades-curriculares')
export class UnidadesCurricularesController {
  constructor(
    private readonly unidadesCurricularesService: UnidadesCurricularesService,
  ) {}

  @Get()
  listar() {
    return this.unidadesCurricularesService.listar();
  }

  @Get(':id')
  buscarPorId(@Param('id') id: string) {
    return this.unidadesCurricularesService.buscarPorId(id);
  }

  @Post()
  criar(@Body() dados: CreateUnidadeCurricularDto) {
    return this.unidadesCurricularesService.criar(dados);
  }

  @Put(':id')
  atualizar(
    @Param('id') id: string,
    @Body() dados: UpdateUnidadeCurricularDto,
  ) {
    return this.unidadesCurricularesService.atualizar(id, dados);
  }

  @Delete(':id')
  remover(@Param('id') id: string) {
    return this.unidadesCurricularesService.remover(id);
  }
}