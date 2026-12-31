
package com.aika.knowledgeassistant;

import static org.junit.jupiter.api.Assertions.assertNotNull;

import java.sql.Connection;
import java.sql.DriverManager;

import org.junit.jupiter.api.Test;

class JdbcConnectionTest {

    @Test
    void shouldConnectToPostgres() throws Exception {

        String url = "jdbc:postgresql://localhost:5433/knowledge_assistant";
        String username = System.getenv("DB_USERNAME");
        String password = System.getenv("DB_PASSWORD");

        assertNotNull(password, "DB_PASSWORD environment variable is missing");

        try (Connection connection =
                DriverManager.getConnection(url, username, password)) {

            System.out.println("JDBC CONNECTION SUCCESSFUL");
            System.out.println("Connected user: "
                    + connection.getMetaData().getUserName());
        }
    }
}
