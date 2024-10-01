package es.upm.fi.epac.eQualINF.model;

import jakarta.persistence.Entity;

import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import lombok.Data;
import lombok.EqualsAndHashCode;

@EqualsAndHashCode(callSuper = true)
@Data
@Entity
public class SubProcess extends Process {

    @ManyToOne
    @JoinColumn(name = "process_father_id")
    private Process father;

}
