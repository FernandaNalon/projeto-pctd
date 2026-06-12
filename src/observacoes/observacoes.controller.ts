import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { ObservacoesService } from './observacoes.service';

@Controller('observacoes')
export class ObservacoesController {
  constructor(
    private readonly observacoesService: ObservacoesService,
  ) {}

  @Get()
  listar() {
    return this.observacoesService.listar();
  }

  @Get('aluno/:alunoId')
  listarPorAluno(@Param('alunoId') alunoId: string) {
    return this.observacoesService.listarPorAluno(alunoId);
  }

  @Get(':id')
  buscarPorId(@Param('id') id: string) {
    return this.observacoesService.buscarPorId(id);
  }

  @Post()
  criar(@Body() dados: any) {
    return this.observacoesService.criar(dados);
  }
}