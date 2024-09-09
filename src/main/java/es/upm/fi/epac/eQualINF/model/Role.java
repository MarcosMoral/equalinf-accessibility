package es.upm.fi.epac.eQualINF.model;

import lombok.Getter;

@Getter
public enum Role {
    USUARIO("Usuario"),
    ADMINISTRADOR("Administrador"),
    SUPER_ADMINISTRADOR("Super-Administrador");

    private final String displayName;

    Role(String displayName) {
        this.displayName = displayName;
    }

}
