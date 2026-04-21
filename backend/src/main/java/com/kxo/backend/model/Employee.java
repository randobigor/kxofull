package com.kxo.backend.model;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;

@Entity
@Table(name = "employees")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Employee {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "first_name", nullable = false, length = 100)
    private String firstName;

    @Column(name = "last_name", nullable = false, length = 100)
    private String lastName;

    @Column(name = "middle_name", length = 100)
    private String middleName;

    @Column(name = "position", length = 200)
    private String position;

    @Column(name = "phone", length = 50)
    private String phone;

    @Column(name = "email", length = 255)
    private String email;

    @Column(name = "telegram_tag", length = 100)
    private String telegramTag;

    @Column(name = "personal_number", length = 100)
    private String personalNumber;

    @Column(name = "is_active", nullable = false)
    @Builder.Default
    private boolean isActive = true;

    @CreationTimestamp
    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    /** Полное имя в формате «Фамилия Имя Отчество». */
    public String getFullName() {
        StringBuilder sb = new StringBuilder(lastName).append(" ").append(firstName);
        if (middleName != null && !middleName.isBlank()) {
            sb.append(" ").append(middleName);
        }
        return sb.toString();
    }

    /** Инициалы — первые буквы фамилии и имени. */
    public String getInitials() {
        return String.valueOf(lastName.charAt(0)) + firstName.charAt(0);
    }
}
