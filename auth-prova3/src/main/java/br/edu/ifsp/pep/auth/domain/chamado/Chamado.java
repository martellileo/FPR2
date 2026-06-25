package br.edu.ifsp.pep.auth.domain.chamado;

import java.sql.Date;
import java.time.LocalDateTime;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.EqualsAndHashCode;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "chamado")
@Getter
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(of = "id")
public class Chamado{
    
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private Long id;

    private String titulo;

    private String descricao;

    private Date dataAbertura;
    
    private StatusRole status;

    private PrioridadeRole prioridade;

    public Chamado(String titulo, String descricao, Date dataAbertura, StatusRole status, PrioridadeRole prioridade){
        this.titulo = titulo;
        this.descricao = descricao;
        this.dataAbertura = dataAbertura;
        this.status = status;
        this.prioridade = prioridade;
    }
}
