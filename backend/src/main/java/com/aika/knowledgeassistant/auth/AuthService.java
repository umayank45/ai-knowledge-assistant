package com.aika.knowledgeassistant.auth;

import java.time.Instant;
import java.util.Locale;
import com.aika.knowledgeassistant.auth.dto.*;
import com.aika.knowledgeassistant.user.AppUser;
import com.aika.knowledgeassistant.user.AppUserRepository;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AuthService {
    private final AppUserRepository users;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JwtTokenService jwtTokenService;

    public AuthService(AppUserRepository users, PasswordEncoder passwordEncoder,
            AuthenticationManager authenticationManager, JwtTokenService jwtTokenService) {
        this.users = users;
        this.passwordEncoder = passwordEncoder;
        this.authenticationManager = authenticationManager;
        this.jwtTokenService = jwtTokenService;
    }

    @Transactional
    public UserResponse register(RegisterRequest request) {
        String email = normalizeEmail(request.email());
        if (users.existsByEmail(email)) throw new EmailAlreadyExistsException();
        AppUser user = new AppUser(request.fullName().trim(), email, passwordEncoder.encode(request.password()));
        try {
            return toResponse(users.saveAndFlush(user));
        } catch (DataIntegrityViolationException exception) {
            throw new EmailAlreadyExistsException();
        }
    }

    @Transactional(readOnly = true)
    public LoginResult login(LoginRequest request) {
        String email = normalizeEmail(request.email());
        Authentication authentication = authenticationManager.authenticate(
                UsernamePasswordAuthenticationToken.unauthenticated(email, request.password()));
        AppUser user = users.findByEmail(authentication.getName())
                .orElseThrow(() -> new IllegalStateException("Authenticated user was not found."));
        boolean rememberMe = Boolean.TRUE.equals(request.rememberMe());
        var ttl = jwtTokenService.getTokenTtl(rememberMe);
        String token = jwtTokenService.issue(user, Instant.now(), rememberMe);
        return new LoginResult(token, rememberMe, new AuthResponse(ttl.toSeconds(), toResponse(user)));
    }

    @Transactional(readOnly = true)
    public UserResponse currentUser(String email) {
        return users.findByEmail(normalizeEmail(email)).map(AuthService::toResponse)
                .orElseThrow(() -> new IllegalStateException("Authenticated user was not found."));
    }

    private static String normalizeEmail(String email) { return email.trim().toLowerCase(Locale.ROOT); }
    private static UserResponse toResponse(AppUser user) {
        return new UserResponse(user.getId(), user.getFullName(), user.getEmail());
    }

    public record LoginResult(String token, boolean rememberMe, AuthResponse response) {}
}
