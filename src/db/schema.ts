import {
  mysqlTable,
  serial,
  varchar,
  mysqlEnum,
  boolean,
  datetime,
  decimal,
  text,
  int,
} from 'drizzle-orm/mysql-core';
import { sql } from 'drizzle-orm';

export const usuarios = mysqlTable('usuarios', {
  id: serial('id').primaryKey(),
  nome: varchar('nome', { length: 255 }).notNull(),
  email: varchar('email', { length: 255 }).notNull(),
  senhaHash: varchar('senha_hash', { length: 255 }).notNull(),
  papel: mysqlEnum('papel', ['ADMIN', 'COOPERADOR']).notNull().default('COOPERADOR'),
  ativo: boolean('ativo').notNull().default(true),
  criadoEm: datetime('criado_em', { mode: 'date' })
    .notNull()
    .default(sql`CURRENT_TIMESTAMP`),
  atualizadoEm: datetime('atualizado_em', { mode: 'date' })
    .notNull()
    .default(sql`CURRENT_TIMESTAMP`),
});

export const doadores = mysqlTable('doadores', {
  id: serial('id').primaryKey(),
  nome: varchar('nome', { length: 255 }).notNull(),
  tipo: mysqlEnum('tipo', ['PF', 'PJ']).notNull().default('PF'),
  email: varchar('email', { length: 255 }),
  telefone: varchar('telefone', { length: 20 }),
  observacoes: text('observacoes'),

  criadoEm: datetime('criado_em', { mode: 'date' })
    .notNull()
    .default(sql`CURRENT_TIMESTAMP`),

  atualizadoEm: datetime('atualizado_em', { mode: 'date' })
    .notNull()
    .default(sql`CURRENT_TIMESTAMP`),
});


export const doacoes = mysqlTable('doacoes', {
  id: serial('id').primaryKey(),
  tipo: mysqlEnum('tipo', ['FINANCEIRA', 'ITEM']).notNull(),
  valor: decimal('valor', { precision: 10, scale: 2 }),
  descricaoItens: text('descricao_itens'),

  dataDoacao: datetime('data_doacao', { mode: 'date' })
    .notNull()
    .default(sql`CURRENT_TIMESTAMP`),

  doadorId: int('doador_id').notNull(),
  registradoPorId: int('registrado_por_id').notNull(),

  criadoEm: datetime('criado_em', { mode: 'date' })
    .notNull()
    .default(sql`CURRENT_TIMESTAMP`),

  atualizadoEm: datetime('atualizado_em', { mode: 'date' })
    .notNull()
    .default(sql`CURRENT_TIMESTAMP`),
});
