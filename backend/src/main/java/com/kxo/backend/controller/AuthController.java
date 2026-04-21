package com.kxo.backend.controller;

import com.kxo.backend.dto.request.ForgotPasswordRequest;
import com.kxo.backend.dto.request.LoginRequest;
import com.kxo.backend.dto.request.ResetPasswordRequest;
import com.kxo.backend.dto.response.LoginResponse;
import com.kxo.backend.service.AuthService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    /**
     * POST /api/auth/login
     * Тело: { email, password }
     * Ответ: { token, user: { id, name, email, role } }
     */
    @PostMapping("/login")
    public ResponseEntity<LoginResponse> login(@Valid @RequestBody LoginRequest request) {
        return ResponseEntity.ok(authService.login(request));
    }

    /**
     * POST /api/auth/forgot-password
     * Тело: { email }
     * Всегда возвращает 200, чтобы не раскрывать список email.
     * TODO: письмо отправляется через emailService (не реализовано).
     */
    @PostMapping("/forgot-password")
    public ResponseEntity<Void> forgotPassword(@Valid @RequestBody ForgotPasswordRequest request) {
        authService.forgotPassword(request);
        return ResponseEntity.ok().build();
    }

    /**
     * POST /api/auth/reset-password
     * Тело: { token, password, confirm }
     */
    @PostMapping("/reset-password")
    public ResponseEntity<Void> resetPassword(@Valid @RequestBody ResetPasswordRequest request) {
        authService.resetPassword(request);
        return ResponseEntity.ok().build();
    }
}
