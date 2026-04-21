package com.kxo.backend.dto.request;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record LoginRequest(
        @NotBlank(message = "Введите email")
        @Email(message = "Неверный формат email")
        String email,

        @NotBlank(message = "Введите пароль")
        @Size(min = 6, message = "Минимум 6 символов")
        String password
) {}
