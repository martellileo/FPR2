package br.edu.ifsp.pep.auth.controller;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.atomic.AtomicLong;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import br.edu.ifsp.pep.auth.domain.venda.VendaDTO;

@RestController
@RequestMapping("vendas")
public class VendaController {

    private final List<VendaDTO> vendas = new ArrayList<>(List.of(
        new VendaDTO(1L, LocalDate.now().minusDays(2).toString(), "Cliente Alfa"),
        new VendaDTO(2L, LocalDate.now().minusDays(1).toString(), "Cliente Beta"),
        new VendaDTO(3L, LocalDate.now().toString(), "Cliente Gama")
    ));

    private final AtomicLong sequence = new AtomicLong(4L);

    //* ADMIN
    @PostMapping
    public ResponseEntity<String> adicionar(@RequestBody(required = false) VendaDTO vendaRequest) {
        var cliente = vendaRequest != null && vendaRequest.cliente() != null && !vendaRequest.cliente().isBlank()
            ? vendaRequest.cliente()
            : "Nova venda";

        var venda = new VendaDTO(
            sequence.getAndIncrement(),
            LocalDate.now().toString(),
            cliente
        );

        vendas.add(venda);
        return ResponseEntity.ok("Venda adicionada.");
    }

    //* ADMIN ou USER
    @GetMapping()
    public ResponseEntity<List<VendaDTO>> obterTodas() {
        return ResponseEntity.ok(vendas);
    }

}
