package com.kxo.backend.controller;

import com.kxo.backend.dto.request.ChangePasswordRequest;
import com.kxo.backend.dto.response.MeResponse;
import com.kxo.backend.service.AuthService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/me")
@RequiredArgsConstructor
public class MeController {

    private final AuthService authService;

    /**
     * GET /api/me
     * Возвращает профиль текущего аутентифицированного пользователя.
     */
    @GetMapping
    public ResponseEntity<MeResponse> getMe(Authentication auth) {
        return ResponseEntity.ok(authService.getMe(auth.getName()));
    }

    /**
     * POST /api/me/password
     * Тело: { current, next, confirm }
     */
    @PostMapping("/password")
    public ResponseEntity<Void> changePassword(
            Authentication auth,
            @Valid @RequestBody ChangePasswordRequest request
    ) {
        authService.changePassword(auth.getName(), request);
        return ResponseEntity.ok().build();
    }
}
