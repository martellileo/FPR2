package br.edu.ifsp.pep.auth.service;

import java.util.List;

import org.springframework.stereotype.Service;

import br.edu.ifsp.pep.auth.domain.chamado.Chamado;
import br.edu.ifsp.pep.auth.domain.chamado.PrioridadeRole;
import br.edu.ifsp.pep.auth.repository.ChamadoRepository;

@Service
public class ChamadoService {
    private final ChamadoRepository chamadoRepository;

    public ChamadoService(ChamadoRepository chamadoRepository) {
        this.chamadoRepository = chamadoRepository;
    }

    public List<Chamado> listarPorPrioridade(PrioridadeRole prioridade) {
        return this.chamadoRepository.findByPrioridade(prioridade);
    }
}
