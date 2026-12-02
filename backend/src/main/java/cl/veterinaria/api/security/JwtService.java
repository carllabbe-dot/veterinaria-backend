package cl.veterinaria.api.security;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.io.Decoders;
import io.jsonwebtoken.security.Keys;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import javax.crypto.SecretKey;
import java.util.Date;

@Service
public class JwtService {

    @Value("${JWT_SECRET}")
    private String secretKey;

    private final long expiration = 3600000;

    private SecretKey getSigningKey() {

        byte[] keyBytes = Decoders.BASE64.decode(secretKey);

        return Keys.hmacShaKeyFor(keyBytes);
    }

    public String generarToken(String correo, String role) {

        return Jwts.builder()
                .subject(correo)
                .claim("role", role)
                .issuedAt(new Date())
                .expiration(new Date(
                        System.currentTimeMillis() + expiration
                ))
                .signWith(getSigningKey())
                .compact();
    }

    private Claims extraerClaims(String token) {

        return Jwts.parser()
                .verifyWith(getSigningKey())
                .build()
                .parseSignedClaims(token)
                .getPayload();
    }

    public String extraerCorreo(String token) {

        return extraerClaims(token).getSubject();
    }

    public String extraerRole(String token) {

        return extraerClaims(token).get("role", String.class);
    }

    public boolean validarToken(String token) {

        try {
            extraerClaims(token);
            return true;

        } catch (Exception e) {
            return false;
        }
    }
}