package es.upm.fi.equalinf.saic.model;

import jakarta.persistence.*;
import lombok.Data;

import java.util.List;

@Data
@Entity
@Table(name = "indicator_group")
public class IndicatorGroup {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;
    private String coding;
    private String indicator_group_name;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "process_id")
    private Process process;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "origin")
    private Origin origin;

    @ManyToMany(fetch = FetchType.EAGER)
    @JoinTable(
            name = "inds_group_have_attribs",
            joinColumns = @JoinColumn(name = "indicator_group_id"),
            inverseJoinColumns = @JoinColumn(name = "attribute_id")
    )
    private List<Attribute> attributes;

}
