import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

export async function POST(request) {
  try {
    const { login, senha } = await request.json();

    const usuario = await prisma.usuario.findUnique({
      where: { nome: login },
    });

    if (!usuario || !(await bcrypt.compare(senha, usuario.senha))) {
      return NextResponse.json(
        { erro: 'Login ou senha inválidos' }, 
        { status: 401 }
      );
    }

    return NextResponse.json({
      sucesso: true,
      usuario: { id: usuario.id, nome: usuario.nome },
    });
  } catch (error) {
    console.error('Erro no login:', error);
    return NextResponse.json(
      { erro: 'Erro no servidor' }, 
      { status: 500 }
    );
  }
}