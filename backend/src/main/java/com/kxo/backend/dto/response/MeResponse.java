package com.kxo.backend.dto.response;

import java.util.List;

/**
 * Ответ GET /api/me.
 * Структура соответствует моку в MyProfilePage.tsx фронтенда.
 */
public record MeResponse(
        Long id,
        String name,
        String role,
        String initials,
        List<InfoRow> rows
) {}
