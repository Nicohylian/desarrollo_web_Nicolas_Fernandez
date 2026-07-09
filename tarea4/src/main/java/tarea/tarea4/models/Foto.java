package tarea.tarea4.models;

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
public class Foto {
    
    @Id
    @SequenceGenerator(
        name = "foto_sequence",
        sequenceName = "foto_sequence",
        allocationSize = 1
    )
    @GeneratedValue(
        strategy = GenerationType.SEQUENCE,
        generator = "foto_sequence"
    )
    private Integer id;

    @Column(name= "ruta_archivo")
    @NotNull
    private String rutaArchivo;

    @Column(name= "nombre_archivo")
    @NotNull
    private String nombreArchivo;

    @Column(name = "actividad_id")
    @NotNull
    private Integer actividadId;

    @NotNull
    private byte eliminada;

    public Foto(){
    }

    public Foto(String rutaArchivo,
                String nombreArchivo,
                Integer actividadId) {
        this.rutaArchivo = rutaArchivo;
        this.nombreArchivo = nombreArchivo;
        this.actividadId = actividadId;
        this.eliminada = 0;
    }

    public Integer getId(){
        return id;
    }

    public String getRutaArchivo() {
        return rutaArchivo;
    }

    public String getNombreArchivo() {
        return nombreArchivo;
    }

    public Integer getActividadId() {
        return actividadId;
    }

    public byte getEliminada() {
        return eliminada;
    }

    public void setEliminada(byte eliminada){
        this.eliminada = eliminada;
    }


}
