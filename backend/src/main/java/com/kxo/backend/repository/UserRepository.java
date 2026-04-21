package com.kxo.backend.repository;

import com.kxo.backend.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {

    Optional<User> findByEmail(String email);

    boolean existsByEmail(String email);

    /** Загружает пользователя вместе с сотрудником (избегает N+1). */
    @Query("SELECT u FROM User u JOIN FETCH u.employee WHERE u.email = :email")
    Optional<User> findByEmailWithEmployee(@Param("email") String email);
}
