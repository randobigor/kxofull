--liquibase formatted sql

--changeset randobigor:employees-table splitStatements:FALSE
CREATE TABLE employees
(
    id              BIGSERIAL    PRIMARY KEY,
    first_name      VARCHAR(100) NOT NULL,
    last_name       VARCHAR(100) NOT NULL,
    middle_name     VARCHAR(100),
    position        VARCHAR(200),
    phone           VARCHAR(50),
    email           VARCHAR(255),
    telegram_tag    VARCHAR(100),
    personal_number VARCHAR(100),
    is_active       BOOLEAN      NOT NULL DEFAULT TRUE,
    created_at      TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE UNIQUE INDEX idx_employees_email
    ON employees (email)
    WHERE email IS NOT NULL;

CREATE UNIQUE INDEX idx_employees_personal_number
    ON employees (personal_number)
    WHERE personal_number IS NOT NULL;

--rollback DROP TABLE IF EXISTS employees;
