package tarea.tarea4.models;

import java.time.LocalDateTime;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.SequenceGenerator;
import jakarta.persistence.Table;
import jakarta.validation.constraints.NotNull;

@Entity
@Table
public class Miembro {
    @Id
    @SequenceGenerator(
        name= "miembro_sequence",
        sequenceName = "miembro_sequence",
        allocationSize = 1
    )
    @GeneratedValue(
        strategy = GenerationType.SEQUENCE,
        generator = "miembro_sequence"
    )
    private Integer id;

    @NotNull
    private String nombre;

    @NotNull
    private String email;

    @NotNull
    private String telefono;
    
    @NotNull
    private String rut;

    @Column(name = "fecha_registro")
    @NotNull
    private LocalDateTime fechaRegistro;

    @NotNull
    private Integer comuna_id;

    @NotNull
    private String tipo;

    public Miembro() {
    }

    public Miembro(String nombre,
        String email,
        String telefono,
        String rut,
        LocalDateTime fechaRegistro,
        Integer comuna_id,
        String tipo) {
        this.nombre = nombre;
        this.email = email;
        this.telefono = telefono;
        this.rut = rut;
        this.fechaRegistro = fechaRegistro;
        this.comuna_id = comuna_id;
        this.tipo = tipo;
    }
    public Integer getId() {
        return id;
    }

    public String getNombre() {
        return nombre;
    }

    public String getEmail() {
        return email;
    }

    public String getTelefono() {
        return telefono;
    }

    public String getRut() {
        return rut;
    }

    public LocalDateTime getFechaRegistro() {
        return fechaRegistro;
    }

    public Integer getComunaId() {
        return comuna_id;
    }

    public String getTipo() {
        return tipo;
    }
}