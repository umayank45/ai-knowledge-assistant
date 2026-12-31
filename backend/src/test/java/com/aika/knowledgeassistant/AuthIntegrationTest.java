package com.aika.knowledgeassistant;

import static org.hamcrest.Matchers.not;
import static org.hamcrest.Matchers.isEmptyOrNullString;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.aika.knowledgeassistant.user.AppUserRepository;
import jakarta.servlet.http.Cookie;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;

@SpringBootTest
@AutoConfigureMockMvc
class AuthIntegrationTest {
    @Autowired MockMvc mockMvc;
    @Autowired AppUserRepository users;
    @Autowired PasswordEncoder passwordEncoder;

    @BeforeEach
    void clearUsers() { users.deleteAll(); }

    @Test
    void registrationPersistsOnlyBcryptHashAndLoginUsesHttpOnlyCookie() throws Exception {
        mockMvc.perform(post("/api/auth/register").contentType(MediaType.APPLICATION_JSON).content("""
                {"fullName":"Example Person","email":"PERSON@example.com","password":"StrongPass1!"}
                """))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.email").value("person@example.com"))
                .andExpect(jsonPath("$.passwordHash").doesNotExist());

        var savedUser = users.findByEmail("person@example.com").orElseThrow();
        org.junit.jupiter.api.Assertions.assertNotEquals("StrongPass1!", savedUser.getPasswordHash());
        org.junit.jupiter.api.Assertions.assertTrue(savedUser.getPasswordHash().startsWith("$2"));
        org.junit.jupiter.api.Assertions.assertTrue(passwordEncoder.matches("StrongPass1!", savedUser.getPasswordHash()));

        MvcResult loginResult = mockMvc.perform(post("/api/auth/login").contentType(MediaType.APPLICATION_JSON).content("""
                {"email":"person@example.com","password":"StrongPass1!"}
                """))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.accessToken").doesNotExist())
                .andExpect(jsonPath("$.user.passwordHash").doesNotExist())
                .andReturn();

        Cookie cookie = loginResult.getResponse().getCookie("knowledge_assistant_auth");
        org.junit.jupiter.api.Assertions.assertNotNull(cookie);
        org.junit.jupiter.api.Assertions.assertTrue(cookie.isHttpOnly());
        mockMvc.perform(get("/api/auth/me").cookie(cookie))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.email").value("person@example.com"));
    }

    @Test
    void duplicateEmailReturnsConflictEvenWithDifferentCase() throws Exception {
        register("same@example.com");
        mockMvc.perform(post("/api/auth/register").contentType(MediaType.APPLICATION_JSON).content("""
                {"fullName":"Other Person","email":"SAME@example.com","password":"StrongPass1!"}
                """))
                .andExpect(status().isConflict())
                .andExpect(jsonPath("$.message").value("An account with this email address already exists."));
    }

    @Test
    void invalidRegistrationReturnsFieldErrors() throws Exception {
        mockMvc.perform(post("/api/auth/register").contentType(MediaType.APPLICATION_JSON).content("""
                {"fullName":"A","email":"bad-email","password":"weak"}
                """))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.fieldErrors.email").exists())
                .andExpect(jsonPath("$.fieldErrors.password").exists());
    }

    @Test
    void incorrectPasswordAndUnknownEmailHaveSameAuthenticationResponse() throws Exception {
        register("person@example.com");
        mockMvc.perform(post("/api/auth/login").contentType(MediaType.APPLICATION_JSON).content("""
                {"email":"person@example.com","password":"WrongPass1!"}
                """))
                .andExpect(status().isUnauthorized())
                .andExpect(jsonPath("$.message").value("Email or password is incorrect."));
        mockMvc.perform(post("/api/auth/login").contentType(MediaType.APPLICATION_JSON).content("""
                {"email":"missing@example.com","password":"WrongPass1!"}
                """))
                .andExpect(status().isUnauthorized())
                .andExpect(jsonPath("$.message").value("Email or password is incorrect."));
    }

    @Test
    void rememberMeCreatesPersistentCookie() throws Exception {
        register("person@example.com");
        MvcResult result = mockMvc.perform(post("/api/auth/login").contentType(MediaType.APPLICATION_JSON).content("""
                {"email":"person@example.com","password":"StrongPass1!","rememberMe":true}
                """))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.expiresInSeconds").value(604800))
                .andReturn();
        Cookie cookie = result.getResponse().getCookie("knowledge_assistant_auth");
        org.junit.jupiter.api.Assertions.assertNotNull(cookie);
        org.junit.jupiter.api.Assertions.assertTrue(cookie.getMaxAge() > 0);
    }

    private void register(String email) throws Exception {
        mockMvc.perform(post("/api/auth/register").contentType(MediaType.APPLICATION_JSON).content("""
                {"fullName":"Example Person","email":"%s","password":"StrongPass1!"}
                """.formatted(email))).andExpect(status().isCreated());
    }
}
