package br.edu.ifsp.pep.auth.domain.chamado;

public enum StatusRole {
    ABERTO("aberto"),
    EM_ANDAMENTO("emAndamento"),
    AGUARDANDO_CLIENTE("aguardandoCliente"),
    REABERTO("reaberto"),
    FINALIZADO("finalizado");

    private String role;

    StatusRole(String role) {
        this.role = role;
    }

    public String getRole(){
        return role;
    }
}
