package com.kxo.backend.model.enums;

public enum UserRole {
    ADMIN("Администратор"),
    INSTRUCTOR("Инструктор"),
    KHO("Сотрудник КХО");

    private final String displayName;

    UserRole(String displayName) {
        this.displayName = displayName;
    }

    public String getDisplayName() {
        return displayName;
    }
}
