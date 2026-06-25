
package br.edu.ifsp.pep.auth.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import br.edu.ifsp.pep.auth.domain.venda.Venda;


public interface VendaRepository extends JpaRepository<Venda, Long> {

}
