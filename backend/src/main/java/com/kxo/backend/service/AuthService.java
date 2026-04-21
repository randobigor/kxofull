package com.kxo.backend.service;

import com.kxo.backend.dto.request.ChangePasswordRequest;
import com.kxo.backend.dto.request.ForgotPasswordRequest;
import com.kxo.backend.dto.request.LoginRequest;
import com.kxo.backend.dto.request.ResetPasswordRequest;
import com.kxo.backend.dto.response.InfoRow;
import com.kxo.backend.dto.response.LoginResponse;
import com.kxo.backend.dto.response.MeResponse;
import com.kxo.backend.exception.ApiException;
import com.kxo.backend.model.Employee;
import com.kxo.backend.model.PasswordResetToken;
import com.kxo.backend.model.User;
import com.kxo.backend.repository.PasswordResetTokenRepository;
import com.kxo.backend.repository.UserRepository;
import com.kxo.backend.security.JwtUtil;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Slf4j
@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordResetTokenRepository tokenRepository;
    private final JwtUtil jwtUtil;
    private final PasswordEncoder passwordEncoder;

    // ── Вход ──────────────────────────────────────────────────────────────────

    @Transactional(readOnly = true)
    public LoginResponse login(LoginRequest request) {
        User user = userRepository.findByEmailWithEmployee(request.email())
                .orElseThrow(() -> new ApiException(HttpStatus.UNAUTHORIZED, "Неверный email или пароль"));

        if (!user.isActive()) {
            throw new ApiException(HttpStatus.UNAUTHORIZED, "Учётная запись заблокирована");
        }

        if (!passwordEncoder.matches(request.password(), user.getPasswordHash())) {
            throw new ApiException(HttpStatus.UNAUTHORIZED, "Неверный email или пароль");
        }

        String token = jwtUtil.generateToken(user.getEmail());
        return new LoginResponse(token, LoginResponse.UserInfo.from(user));
    }

    // ── Текущий пользователь ──────────────────────────────────────────────────

    @Transactional(readOnly = true)
    public MeResponse getMe(String email) {
        User user = userRepository.findByEmailWithEmployee(email)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Пользователь не найден"));

        Employee emp = user.getEmployee();
        List<InfoRow> rows = buildEmployeeRows(emp, user.getRole().getDisplayName());

        return new MeResponse(
                user.getId(),
                emp.getFullName(),
                user.getRole().getDisplayName(),
                emp.getInitials(),
                rows
        );
    }

    // ── Смена пароля ──────────────────────────────────────────────────────────

    @Transactional
    public void changePassword(String email, ChangePasswordRequest request) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Пользователь не найден"));

        if (!passwordEncoder.matches(request.current(), user.getPasswordHash())) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "Текущий пароль неверен");
        }

        if (!request.next().equals(request.confirm())) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "Пароли не совпадают");
        }

        user.setPasswordHash(passwordEncoder.encode(request.next()));
        userRepository.save(user);
    }

    // ── Восстановление пароля ─────────────────────────────────────────────────

    /**
     * Создаёт токен сброса пароля и сохраняет его в БД.
     * Всегда возвращает 200 — чтобы не раскрывать, зарегистрирован ли email.
     * TODO: отправить письмо на email с ссылкой /reset-password?token=...
     */
    @Transactional
    public void forgotPassword(ForgotPasswordRequest request) {
        userRepository.findByEmail(request.email()).ifPresent(user -> {
            tokenRepository.deactivateAllByUserId(user.getId());

            PasswordResetToken resetToken = PasswordResetToken.builder()
                    .user(user)
                    .token(UUID.randomUUID().toString())
                    .expiresAt(LocalDateTime.now().plusHours(1))
                    .build();

            tokenRepository.save(resetToken);

            // TODO: emailService.sendPasswordResetEmail(user.getEmail(), resetToken.getToken());
            log.info("Токен сброса пароля создан для пользователя: {}", user.getEmail());
        });
    }

    /**
     * Устанавливает новый пароль по токену из письма.
     */
    @Transactional
    public void resetPassword(ResetPasswordRequest request) {
        if (!request.password().equals(request.confirm())) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "Пароли не совпадают");
        }

        PasswordResetToken resetToken = tokenRepository.findByTokenAndUsedFalse(request.token())
                .orElseThrow(() -> new ApiException(HttpStatus.BAD_REQUEST, "Токен недействителен или уже использован"));

        if (resetToken.isExpired()) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "Срок действия токена истёк. Запросите новую ссылку.");
        }

        User user = resetToken.getUser();
        user.setPasswordHash(passwordEncoder.encode(request.password()));
        userRepository.save(user);

        resetToken.setUsed(true);
        tokenRepository.save(resetToken);
    }

    // ── Вспомогательные методы ────────────────────────────────────────────────

    private List<InfoRow> buildEmployeeRows(Employee emp, String roleDisplayName) {
        List<InfoRow> rows = new ArrayList<>();
        rows.add(new InfoRow("ФИО", emp.getFullName()));
        rows.add(new InfoRow("Должность", roleDisplayName));
        if (emp.getPhone() != null)          rows.add(new InfoRow("Телефон", emp.getPhone()));
        if (emp.getEmail() != null)          rows.add(new InfoRow("Email", emp.getEmail()));
        if (emp.getTelegramTag() != null)    rows.add(new InfoRow("Телеграм тег", emp.getTelegramTag()));
        if (emp.getPersonalNumber() != null) rows.add(new InfoRow("Персональный номер", emp.getPersonalNumber()));
        return rows;
    }
}
