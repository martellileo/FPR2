package br.edu.ifsp.pep.auth.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import br.edu.ifsp.pep.auth.domain.venda.Venda;
import br.edu.ifsp.pep.auth.repository.VendaRepository;

@RestController
@RequestMapping("vendas")
public class VendaController {

    @Autowired
    private VendaRepository vendaRepository;

    //ADMIN
    @PostMapping
    public String adicionar() {
        return new String("Venda adicionada.");
    }

    //ADMIN ou USER
    @GetMapping()
    public List<Venda> obterTodas() {
        // return new String("Retornando Vendas");
        return this.vendaRepository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Venda> obterPeloId(@PathVariable("id") Long id) {
        return vendaRepository.findById(id)
                .map(venda -> ResponseEntity.ok().body(venda))
                .orElse(ResponseEntity.notFound().build());
    }

}
