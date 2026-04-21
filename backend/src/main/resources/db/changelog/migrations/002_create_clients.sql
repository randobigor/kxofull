-- liquibase formatted sql

-- changeset kxo:002-create-clients
CREATE TABLE clients
(
    id              BIGSERIAL    PRIMARY KEY,
    first_name      VARCHAR(100) NOT NULL,
    last_name       VARCHAR(100) NOT NULL,
    middle_name     VARCHAR(100),
    birth_date      DATE,
    phone           VARCHAR(50),
    email           VARCHAR(255),
    telegram_tag    VARCHAR(100),
    personal_number VARCHAR(100),
    is_active       BOOLEAN      NOT NULL DEFAULT TRUE,
    registered_at   TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
    created_at      TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at      TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_clients_email
    ON clients (email)
    WHERE email IS NOT NULL;

CREATE INDEX idx_clients_personal_number
    ON clients (personal_number)
    WHERE personal_number IS NOT NULL;

-- rollback DROP TABLE IF EXISTS clients;

-- changeset kxo:002-create-client-statuses
-- Статусы клиента (Client.statuses, @ElementCollection).
-- Хранятся как имена enum: NEW, VIP, FIRST_CONTACT и т.д.
-- Составной PK исключает дублирование одного статуса у клиента.
CREATE TABLE client_statuses
(
    client_id BIGINT      NOT NULL REFERENCES clients (id) ON DELETE CASCADE,
    status    VARCHAR(50) NOT NULL,
    PRIMARY KEY (client_id, status)
);

-- rollback DROP TABLE IF EXISTS client_statuses;
