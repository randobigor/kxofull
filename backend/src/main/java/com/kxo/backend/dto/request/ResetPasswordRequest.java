package com.kxo.backend.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record ResetPasswordRequest(
        @NotBlank(message = "Токен обязателен")
        String token,

        @NotBlank(message = "Введите новый пароль")
        @Size(min = 6, message = "Минимум 6 символов")
        String password,

        @NotBlank(message = "Повторите новый пароль")
        String confirm
) {}
