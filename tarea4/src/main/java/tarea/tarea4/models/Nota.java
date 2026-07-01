package tarea.tarea4.models;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;
import jakarta.persistence.SequenceGenerator;
import jakarta.persistence.Table;
import jakarta.validation.constraints.NotNull;
import jakarta.persistence.GenerationType;;

@Entity
@Table
public class Nota {
    @Id
    @SequenceGenerator(
        name = "nota_sequence",
        sequenceName = "nota_sequence",
        allocationSize = 1
    )
    @GeneratedValue(
        strategy = GenerationType.SEQUENCE,
        generator = "nota_sequence"
    )
    private Integer id;

    @Column(name = "actividad_id")
    @NotNull
    private Integer actividadId;

    @NotNull
    private Integer nota;

    public Nota(){
    }

    public Nota(Integer actividadId, Integer nota){
        this.actividadId = actividadId;
        this.nota = nota;
    }

    public Integer getId(){
        return id;
    }

    public Integer getActividadId() {
        return actividadId;
    }

    public Integer getNota() {
        return nota;
    }

    public void setNota(Integer nueva_nota) {
        this.nota = nueva_nota;
    }

    public static boolean notaValida(Integer nota) {
        return !(nota < 1 || nota > 7);
    }
}
