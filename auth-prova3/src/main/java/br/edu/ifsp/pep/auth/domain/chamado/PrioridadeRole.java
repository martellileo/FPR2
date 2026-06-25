package br.edu.ifsp.pep.auth.domain.chamado;

public enum PrioridadeRole {
    BAIXA("baixa"),
    MEDIA("media"),
    ALTA("alta");

    private String role;

    PrioridadeRole(String role){
        this.role = role;
    }

    public String getRole() {
        return role;
    }
}
