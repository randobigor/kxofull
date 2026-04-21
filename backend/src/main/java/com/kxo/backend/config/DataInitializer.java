package com.kxo.backend.config;

import com.kxo.backend.model.Employee;
import com.kxo.backend.model.User;
import com.kxo.backend.model.enums.UserRole;
import com.kxo.backend.repository.EmployeeRepository;
import com.kxo.backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

/**
 * Создаёт тестового пользователя при первом запуске, если база пустая.
 *
 * Учётные данные для входа:
 *   Email:    admin@762.ru
 *   Пароль:   Test1234!
 */
@Slf4j
@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final EmployeeRepository employeeRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    @Transactional
    public void run(String... args) {
        if (userRepository.count() > 0) {
            return;
        }

        Employee employee = Employee.builder()
                .firstName("Игорь")
                .lastName("Рахманов")
                .middleName("Вадимович")
                .position("Инструктор")
                .phone("+7 (985) 774-11-11")
                .email("admin@762.ru")
                .telegramTag("@rahmanov11")
                .personalNumber("111431-abc")
                .build();
        employeeRepository.save(employee);

        User user = User.builder()
                .email("admin@762.ru")
                .passwordHash(passwordEncoder.encode("Test1234!"))
                .role(UserRole.INSTRUCTOR)
                .employee(employee)
                .build();
        userRepository.save(user);

        log.info("=================================================");
        log.info("Тестовый пользователь создан:");
        log.info("  Email:  admin@762.ru");
        log.info("  Пароль: Test1234!");
        log.info("=================================================");
    }
}
