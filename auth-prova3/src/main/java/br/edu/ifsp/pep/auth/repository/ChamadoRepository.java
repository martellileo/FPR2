package br.edu.ifsp.pep.auth.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import br.edu.ifsp.pep.auth.domain.chamado.Chamado;
import br.edu.ifsp.pep.auth.domain.chamado.StatusRole;
import br.edu.ifsp.pep.auth.domain.chamado.PrioridadeRole;

public interface ChamadoRepository extends JpaRepository<Chamado, Long>{
    List<Chamado> findByStatus(StatusRole status);
    List<Chamado> findByPrioridade(PrioridadeRole prioridade);
}
