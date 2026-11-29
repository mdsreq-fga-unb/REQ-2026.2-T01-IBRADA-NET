ALTER TABLE `Payment`
    ADD COLUMN `checkoutId` VARCHAR(191) NULL,
    ADD COLUMN `checkoutUrl` TEXT NULL,
    ADD COLUMN `chargeId` VARCHAR(191) NULL,
    ADD COLUMN `installments` INTEGER NOT NULL DEFAULT 1,
    ADD COLUMN `refundedAmount` DECIMAL(10, 2) NULL,
    ADD COLUMN `retainedAmount` DECIMAL(10, 2) NULL,
    ADD COLUMN `failureReason` VARCHAR(191) NULL,
    ADD COLUMN `refundedAt` DATETIME(3) NULL,
    ADD COLUMN `updatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3);

CREATE UNIQUE INDEX `Payment_externalId_key` ON `Payment`(`externalId`);

CREATE UNIQUE INDEX `Payment_checkoutId_key` ON `Payment`(`checkoutId`);

CREATE TABLE `PaymentWebhookLog` (
    `id` VARCHAR(191) NOT NULL,
    `eventKey` VARCHAR(191) NOT NULL,
    `externalId` VARCHAR(191) NULL,
    `status` VARCHAR(191) NOT NULL,
    `rawPayload` JSON NOT NULL,
    `processedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `PaymentWebhookLog_eventKey_key`(`eventKey`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;