-- liquibase formatted sql

-- changeset kxo:003-create-users
-- role хранится как имя enum: ADMIN, INSTRUCTOR, KHO
-- employee_id — UNIQUE, т.к. User.employee это @OneToOne (один сотрудник = одна учётная запись)
CREATE TABLE users
(
    id            BIGSERIAL    PRIMARY KEY,
    email         VARCHAR(255) NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role          VARCHAR(50)  NOT NULL,
    employee_id   BIGINT       NOT NULL REFERENCES employees (id),
    is_active     BOOLEAN      NOT NULL DEFAULT TRUE,
    created_at    TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE UNIQUE INDEX idx_users_email        ON users (email);
CREATE UNIQUE INDEX idx_users_employee_id  ON users (employee_id);

-- rollback DROP TABLE IF EXISTS users;
