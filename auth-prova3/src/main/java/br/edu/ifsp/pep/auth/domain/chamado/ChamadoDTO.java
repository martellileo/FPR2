package br.edu.ifsp.pep.auth.domain.chamado;

import java.sql.Date;

public record ChamadoDTO(String titulo, String descricao, Date dataAbertura, StatusRole status, PrioridadeRole prioridade) {
    
}
