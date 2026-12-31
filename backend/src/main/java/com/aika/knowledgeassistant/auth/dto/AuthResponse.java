package com.aika.knowledgeassistant.auth.dto;

public record AuthResponse(long expiresInSeconds, UserResponse user) {
}
