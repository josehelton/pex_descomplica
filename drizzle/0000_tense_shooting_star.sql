CREATE TABLE `doacoes` (
	`id` serial AUTO_INCREMENT NOT NULL,
	`tipo` enum('FINANCEIRA','ITEM') NOT NULL,
	`valor` decimal(10,2),
	`descricao_itens` text,
	`data_doacao` datetime(3) NOT NULL DEFAULT NOW(),
	`doador_id` int NOT NULL,
	`registrado_por_id` int NOT NULL,
	`criado_em` datetime(3) NOT NULL DEFAULT NOW(),
	`atualizado_em` datetime(3) NOT NULL DEFAULT NOW(),
	CONSTRAINT `doacoes_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `doadores` (
	`id` serial AUTO_INCREMENT NOT NULL,
	`nome` varchar(255) NOT NULL,
	`tipo` enum('PF','PJ') NOT NULL DEFAULT 'PF',
	`email` varchar(255) NOT NULL,
	`telefone` varchar(20),
	`observacoes` text,
	`criado_em` datetime(3) NOT NULL DEFAULT NOW(),
	`atualizado_em` datetime(3) NOT NULL DEFAULT NOW(),
	CONSTRAINT `doadores_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `usuarios` (
	`id` serial AUTO_INCREMENT NOT NULL,
	`nome` varchar(255) NOT NULL,
	`papel` enum('ADMIN','COOPERADOR') DEFAULT 'COOPERADOR',
	`ativo` boolean NOT NULL DEFAULT true,
	`criado_em` datetime(3) NOT NULL DEFAULT NOW(),
	`atualizado_em` datetime(3) NOT NULL DEFAULT NOW(),
	CONSTRAINT `usuarios_id` PRIMARY KEY(`id`)
);
