package com.kxo.backend.dto.response;

import com.kxo.backend.model.User;

public record LoginResponse(
        String token,
        UserInfo user
) {
    /**
     * Краткая информация о пользователе, возвращаемая вместе с токеном.
     * role — отображаемое название (например «Инструктор»), не enum-имя.
     */
    public record UserInfo(
            Long id,
            String name,
            String email,
            String role
    ) {
        public static UserInfo from(User user) {
            return new UserInfo(
                    user.getId(),
                    user.getEmployee().getFullName(),
                    user.getEmail(),
                    user.getRole().getDisplayName()
            );
        }
    }
}
