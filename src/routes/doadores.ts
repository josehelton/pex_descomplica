import { Router, Request, Response } from 'express';
import { db } from '../db/client';
import { doadores } from '../db/schema';
import { eq } from 'drizzle-orm';

const router = Router();

// LISTAR TODOS OS DOADORES
router.get('/', async (_req: Request, res: Response) => {
  try {
    const lista = await db.select().from(doadores);
    return res.json(lista);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Erro ao listar doadores' });
  }
});

// CRIAR NOVO DOADOR
router.post('/', async (req: Request, res: Response) => {
  try {
    const { nome, tipo, email, telefone, observacoes } = req.body;

    if (!nome) {
      return res.status(400).json({ message: 'Nome é obrigatório' });
    }

    await db.insert(doadores).values({
      nome,
      tipo: tipo ?? 'PF',
      email,
      telefone,
      observacoes,
    });

    return res.status(201).json({ message: 'Doador criado com sucesso' });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Erro ao criar doador' });
  }
});

// ATUALIZAR DOADOR
router.put('/:id', async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const { nome, tipo, email, telefone, observacoes } = req.body;

    if (Number.isNaN(id)) {
      return res.status(400).json({ message: 'ID inválido' });
    }

    const [existe] = await db
      .select()
      .from(doadores)
      .where(eq(doadores.id, id));

    if (!existe) {
      return res.status(404).json({ message: 'Doador não encontrado' });
    }

    await db
      .update(doadores)
      .set({
        nome,
        tipo,
        email,
        telefone,
        observacoes,
      })
      .where(eq(doadores.id, id));

    return res.json({ message: 'Doador atualizado com sucesso' });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Erro ao atualizar doador' });
  }
});

// DELETAR DOADOR
router.delete('/:id', async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);

    if (Number.isNaN(id)) {
      return res.status(400).json({ message: 'ID inválido' });
    }

    const [existe] = await db
      .select()
      .from(doadores)
      .where(eq(doadores.id, id));

    if (!existe) {
      return res.status(404).json({ message: 'Doador não encontrado' });
    }

    await db.delete(doadores).where(eq(doadores.id, id));

    return res.json({ message: 'Doador removido com sucesso' });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Erro ao remover doador' });
  }
});

export default router;
