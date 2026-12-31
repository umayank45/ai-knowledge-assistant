package com.aika.knowledgeassistant.auth;

import java.time.Duration;
import java.time.Instant;
import com.aika.knowledgeassistant.user.AppUser;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.oauth2.jose.jws.MacAlgorithm;
import org.springframework.security.oauth2.jwt.*;
import org.springframework.stereotype.Service;

@Service
public class JwtTokenService {
    private static final String ISSUER = "knowledge-assistant";
    private static final Duration REMEMBERED_TTL = Duration.ofDays(7);
    private final JwtEncoder encoder;
    private final Duration tokenTtl;

    public JwtTokenService(JwtEncoder encoder, @Value("${app.jwt.expiration:PT30M}") Duration tokenTtl) {
        this.encoder = encoder;
        this.tokenTtl = tokenTtl;
    }

    public String issue(AppUser user, Instant now, boolean rememberMe) {
        Duration ttl = getTokenTtl(rememberMe);
        JwtClaimsSet claims = JwtClaimsSet.builder().issuer(ISSUER).subject(user.getEmail())
                .issuedAt(now).expiresAt(now.plus(ttl)).claim("name", user.getFullName()).build();
        JwsHeader header = JwsHeader.with(MacAlgorithm.HS256).build();
        return encoder.encode(JwtEncoderParameters.from(header, claims)).getTokenValue();
    }

    public Duration getTokenTtl(boolean rememberMe) {
        return rememberMe ? REMEMBERED_TTL : tokenTtl;
    }
}
