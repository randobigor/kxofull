package com.kxo.backend.dto.request;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

public record ForgotPasswordRequest(
        @NotBlank(message = "Введите email")
        @Email(message = "Неверный формат email")
        String email
) {}
