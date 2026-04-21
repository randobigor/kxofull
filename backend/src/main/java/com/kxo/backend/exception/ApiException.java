package com.kxo.backend.exception;

import lombok.Getter;
import org.springframework.http.HttpStatus;

/**
 * Бизнес-исключение с HTTP-статусом.
 * Перехватывается GlobalExceptionHandler и возвращается клиенту в виде ErrorResponse.
 */
@Getter
public class ApiException extends RuntimeException {

    private final HttpStatus status;

    public ApiException(HttpStatus status, String message) {
        super(message);
        this.status = status;
    }
}
