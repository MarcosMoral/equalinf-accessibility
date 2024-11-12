package es.upm.fi.epac.eQualINF.model;

import jakarta.persistence.*;
import lombok.Data;

import java.util.List;

@Data
@Entity
@Table(name = "unit")
public class Unit {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;
    private String unit_name;
    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "responsible_id")
    private User responsible;
    @ManyToMany(fetch = FetchType.EAGER)
    @JoinTable(
            name = "user_belongs_to_unit",
            joinColumns = @JoinColumn(name = "unit_id"),
            inverseJoinColumns = @JoinColumn(name = "user_id")
    )
    private List<User> authorizedUsers;

    public Unit() {
    }

    public Unit(Integer id, String unit_name) {
        this.id = id;
        this.unit_name = unit_name;
    }

}