import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { AlunosService } from './alunos.service';
import { CreateAlunoDto } from './dto/create-aluno.dto';
import { UpdateAlunoDto } from './dto/update-aluno.dto';

@Controller('alunos')
export class AlunosController {
  constructor(private readonly alunosService: AlunosService) {}

  @Get()
  listar() {
    return this.alunosService.listar();
  }

  @Get(':id')
  buscarPorId(@Param('id') id: string) {
    return this.alunosService.buscarPorId(id);
  }

  @Post()
  criar(@Body() dados: CreateAlunoDto) {
    return this.alunosService.criar(dados);
  }

  @Put(':id')
  atualizar(
    @Param('id') id: string,
    @Body() dados: UpdateAlunoDto,
  ) {
    return this.alunosService.atualizar(id, dados);
  }

  @Delete(':id')
  remover(@Param('id') id: string) {
    return this.alunosService.remover(id);
  }
}