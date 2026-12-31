package com.aika.knowledgeassistant.auth;
public class EmailAlreadyExistsException extends RuntimeException {
    public EmailAlreadyExistsException() { super("An account with this email address already exists."); }
}
