package br.edu.ifsp.pep.auth.domain.user;

public record LoginResponseDTO(String token, String login, UserRole role) {
}
