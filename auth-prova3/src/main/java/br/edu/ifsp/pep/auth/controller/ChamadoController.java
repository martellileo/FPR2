package br.edu.ifsp.pep.auth.controller;

import br.edu.ifsp.pep.auth.repository.ChamadoRepository;
import br.edu.ifsp.pep.auth.service.ChamadoService;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import br.edu.ifsp.pep.auth.domain.chamado.Chamado;
import br.edu.ifsp.pep.auth.domain.chamado.ChamadoDTO;
import br.edu.ifsp.pep.auth.domain.chamado.PrioridadeRole;
import br.edu.ifsp.pep.auth.domain.chamado.StatusRole;
import br.edu.ifsp.pep.auth.domain.user.User;
import br.edu.ifsp.pep.auth.domain.user.UserRole;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;


@RestController
@RequestMapping("api/chamados")
public class ChamadoController {
    
    @Autowired
    private ChamadoRepository chamadoRepository;

    @Autowired
    private ChamadoService chamadoService;
    
    private ChamadoDTO chamadoDTO;


    //* POST /api/chamados/
    @PostMapping()
    public ResponseEntity criarChamado(@RequestBody ChamadoDTO dto) {
        System.out.println("cadastro");
        Chamado chamado = new Chamado(dto.titulo(), dto.descricao(), dto.dataAbertura(), dto.status(), dto.prioridade());
        
        return ResponseEntity.ok(chamado);
    }
    
    //* GET /api/chamados/
    @GetMapping()
    public List<Chamado> obterTodas() {
        User status = (User) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        if(status.getRole() == UserRole.USER){
            return this.chamadoRepository.findByStatus(StatusRole.ABERTO);
        }
        
        return this.chamadoRepository.findAll();
    }

    //* GET /api/chamados/prioridade/{prioridade}
    @GetMapping("/prioridade/{prioridade}")
    public List<Chamado> listarPorPrioridade(@PathVariable PrioridadeRole prioridade) {
        User status = (User) SecurityContextHolder.getContext().getAuthentication().getPrincipal();

        if(status.getRole() == UserRole.USER) {
            List<Chamado> chamados = chamadoService.listarPorPrioridade(PrioridadeRole.BAIXA);
            return chamados;
        }

        List<Chamado> chamados = chamadoService.listarPorPrioridade(prioridade);
        return chamados;
    }

    //* DELETE /api/chamados/{id}
    @DeleteMapping("/{id}")
    public void deletarChamado(@PathVariable Long id){
        chamadoRepository.deleteById(id);
    }
}
