package com.kxo.backend.dto.response;

/**
 * Строка «лейбл → значение» для отображения в профилях сотрудников и клиентов.
 * Соответствует типу InfoRow на фронтенде (EmployeeProfilePage, ClientProfilePage, MyProfilePage).
 */
public record InfoRow(String label, String value) {}
