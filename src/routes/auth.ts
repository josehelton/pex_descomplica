import { Router, Request, Response } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { db } from '../db/client';
import { usuarios } from '../db/schema';
import { eq } from 'drizzle-orm';

const router = Router();

router.post('/register', async (req: Request, res: Response) => {
  try {
    const { nome, email, senha, papel } = req.body;

    if (!nome || !email || !senha) {
      return res
        .status(400)
        .json({ message: 'Nome, e-mail e senha são obrigatórios' });
    }

    const existente = await db
      .select()
      .from(usuarios)
      .where(eq(usuarios.email, email));

    if (existente.length > 0) {
      return res.status(400).json({ message: 'E-mail já cadastrado' });
    }

    const senhaHash = await bcrypt.hash(senha, 10);

    await db.insert(usuarios).values({
      nome,
      email,
      senhaHash,
      papel: papel ?? 'COOPERADOR',
    });

    const [novo] = await db
      .select({
        id: usuarios.id,
        nome: usuarios.nome,
        email: usuarios.email,
        papel: usuarios.papel,
      })
      .from(usuarios)
      .where(eq(usuarios.email, email));

    return res.status(201).json(novo);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Erro ao registrar usuário' });
  }
});

router.post('/login', async (req: Request, res: Response) => {
  try {
    const { email, senha } = req.body;

    if (!email || !senha) {
      return res
        .status(400)
        .json({ message: 'E-mail e senha são obrigatórios' });
    }

    const [usuario] = await db
      .select()
      .from(usuarios)
      .where(eq(usuarios.email, email));

    if (!usuario) {
      return res.status(401).json({ message: 'Credenciais inválidas' });
    }

    const senhaValida = await bcrypt.compare(senha, usuario.senhaHash);

    if (!senhaValida) {
      return res.status(401).json({ message: 'Credenciais inválidas' });
    }

    const secret = process.env.JWT_SECRET;
    if (!secret) {
      return res
        .status(500)
        .json({ message: 'Erro de configuração no servidor (JWT)' });
    }

    const token = jwt.sign(
      {
        id: usuario.id,
        papel: usuario.papel,
      },
      secret,
      { expiresIn: '1d' }
    );

    return res.json({
      token,
      usuario: {
        id: usuario.id,
        nome: usuario.nome,
        email: usuario.email,
        papel: usuario.papel,
      },
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Erro ao fazer login' });
  }
});

router.get('/seed-admin', async (req: Request, res: Response) => {
  const emailAdmin = 'admin@admin.com';

  try {
    // 1. Ver se o admin já existe
    const existente = await db
      .select()
      .from(usuarios)
      .where(eq(usuarios.email, emailAdmin));

    if (existente.length > 0) {
      return res.json({
        message: 'Usuário admin já existe',
        email: emailAdmin,
        senha: 'admin123',
      });
    }

    // 2. Criar a senha embaralhada (hash)
    const senhaHash = await bcrypt.hash('admin123', 10);

    // 3. Inserir o usuário admin
    await db.insert(usuarios).values({
      nome: 'Administrador',
      email: emailAdmin,
      senhaHash: senhaHash, // 👈 NOME IGUAL AO DO SCHEMA
      papel: 'ADMIN',
      // ativo, criadoEm, atualizadoEm usam os defaults do banco
    });

    // 4. Buscar o usuário novo só para retornar os dados
    const [novoAdmin] = await db
      .select()
      .from(usuarios)
      .where(eq(usuarios.email, emailAdmin));

    return res.json({
      message: 'Usuário admin criado com sucesso!',
      usuario: novoAdmin,
      email: emailAdmin,
      senha: 'admin123',
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Erro ao criar usuário admin' });
  }
});



export default router;
