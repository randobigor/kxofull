package com.kxo.backend.dto.response;

import java.time.Instant;

/**
 * Единый формат ошибок API.
 * Задокументирован в корневом CLAUDE.md и backend/CLAUDE.md.
 */
public record ErrorResponse(
        int status,
        String error,
        String message,
        String path,
        Instant timestamp
) {}
