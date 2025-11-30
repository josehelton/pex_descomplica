ALTER TABLE `doacoes` MODIFY COLUMN `data_doacao` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP;--> statement-breakpoint
ALTER TABLE `doacoes` MODIFY COLUMN `criado_em` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP;--> statement-breakpoint
ALTER TABLE `doacoes` MODIFY COLUMN `atualizado_em` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP;--> statement-breakpoint
ALTER TABLE `doadores` MODIFY COLUMN `email` varchar(255);--> statement-breakpoint
ALTER TABLE `usuarios` MODIFY COLUMN `papel` enum('ADMIN','COOPERADOR') NOT NULL DEFAULT 'COOPERADOR';--> statement-breakpoint
ALTER TABLE `usuarios` ADD `email` varchar(255) NOT NULL;--> statement-breakpoint
ALTER TABLE `usuarios` ADD `senha_hash` varchar(255) NOT NULL;