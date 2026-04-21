package com.kxo.backend.model.enums;

import com.fasterxml.jackson.annotation.JsonCreator;
import com.fasterxml.jackson.annotation.JsonValue;

/**
 * Статусы клиента — значения совпадают с фронтендом (StatusChip.tsx).
 * В БД хранится имя enum (NEW, VIP и т.д.), в JSON сериализуется как строка с дефисами.
 */
public enum ClientStatusType {
    NEW("new"),
    FIRST_CONTACT("first-contact"),
    ONE_TIME("one-time"),
    REPEAT("repeat"),
    REGULAR("regular"),
    DORMANT("dormant"),
    LOST("lost"),
    BLACKLIST("blacklist"),
    AGENT("agent"),
    VIP("vip"),
    NORMAL("normal");

    private final String value;

    ClientStatusType(String value) {
        this.value = value;
    }

    @JsonValue
    public String getValue() {
        return value;
    }

    @JsonCreator
    public static ClientStatusType fromValue(String value) {
        for (ClientStatusType status : values()) {
            if (status.value.equals(value)) {
                return status;
            }
        }
        throw new IllegalArgumentException("Неизвестный статус клиента: " + value);
    }
}
