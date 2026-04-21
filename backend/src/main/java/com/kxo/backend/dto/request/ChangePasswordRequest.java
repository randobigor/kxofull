package com.kxo.backend.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record ChangePasswordRequest(
        @NotBlank(message = "Введите текущий пароль")
        String current,

        @NotBlank(message = "Введите новый пароль")
        @Size(min = 6, message = "Минимум 6 символов")
        String next,

        @NotBlank(message = "Повторите новый пароль")
        String confirm
) {}
