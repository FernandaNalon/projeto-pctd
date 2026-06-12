import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async listar() {
    return this.prisma.user.findMany({
      where: {
        deletedAt: null,
      },
      orderBy: {
        nome: 'asc',
      },
    });
  }

  async buscarPorId(id: string) {
    return this.prisma.user.findUnique({
      where: { id },
      include: {
        docente: true,
      },
    });
  }

  async criar(dados: any) {
    return this.prisma.user.create({
      data: {
        nome: dados.nome,
        email: dados.email,
        senhaHash: dados.senhaHash,
        role: dados.role ?? 'DOCENTE',
        ativo: dados.ativo ?? true,
      },
    });
  }

  async atualizar(id: string, dados: any) {
    return this.prisma.user.update({
      where: { id },
      data: {
        nome: dados.nome,
        email: dados.email,
        senhaHash: dados.senhaHash,
        role: dados.role,
        ativo: dados.ativo,
      },
    });
  }

  async remover(id: string) {
    return this.prisma.user.update({
      where: { id },
      data: {
        deletedAt: new Date(),
      },
    });
  }
}