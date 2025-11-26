package com.libreria.LibreriaOnline.security;

import io.jsonwebtoken.*;
import io.jsonwebtoken.security.Keys;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import java.security.Key;
import java.util.Date;
import java.util.Map;

@Component
public class JwtUtil {

  private final Key key;
  private final long accessMillis;
  private final long refreshMillis;

  public JwtUtil(
      @Value("${app.jwt.secret}") String secret,
      @Value("${app.jwt.expiration-minutes}") long expMinutes,
      @Value("${app.jwt.refresh-expiration-days}") long refreshDays) {
    this.key = Keys.hmacShaKeyFor(secret.getBytes());
    this.accessMillis = expMinutes * 60_000L;
    this.refreshMillis = refreshDays * 24L * 60L * 60L * 1000L;
  }

  public String generateAccessToken(String subject, Map<String, Object> claims){
    return Jwts.builder()
        .setClaims(claims)
        .setSubject(subject)
        .setIssuedAt(new Date())
        .setExpiration(new Date(System.currentTimeMillis() + accessMillis))
        .signWith(key, SignatureAlgorithm.HS256)
        .compact();
  }

  public String generateRefreshToken(String subject){
    return Jwts.builder()
        .setSubject(subject)
        .setIssuedAt(new Date())
        .setExpiration(new Date(System.currentTimeMillis() + refreshMillis))
        .signWith(key, SignatureAlgorithm.HS256)
        .compact();
  }

  public Jws<Claims> parse(String token) { return Jwts.parserBuilder().setSigningKey(key).build().parseClaimsJws(token); }
  public String getSubject(String token){ return parse(token).getBody().getSubject(); }
}
