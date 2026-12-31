package com.aika.knowledgeassistant;

import java.sql.Connection;
import java.sql.DriverManager;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.condition.EnabledIfEnvironmentVariable;

class JdbcConnectionTest {

    @Test
    @EnabledIfEnvironmentVariable(named = "RUN_POSTGRES_INTEGRATION_TESTS", matches = "true")
    void shouldConnectToPostgresWhenExplicitlyEnabled() throws Exception {
        String url = System.getenv().getOrDefault(
                "DATABASE_URL", "jdbc:postgresql://localhost:5433/knowledge_assistant");
        String username = System.getenv("DB_USERNAME");
        String password = System.getenv("DB_PASSWORD");

        try (Connection connection = DriverManager.getConnection(url, username, password)) {
            org.junit.jupiter.api.Assertions.assertTrue(connection.isValid(2));
        }
    }
}
