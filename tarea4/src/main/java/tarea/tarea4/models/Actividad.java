package tarea.tarea4.models;


import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.SequenceGenerator;
import jakarta.persistence.Table;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Null;

@Entity
@Table
public class Actividad {

    @Id
    @SequenceGenerator(
        name = "actividad_sequence",
        sequenceName = "actividad_sequence",
        allocationSize = 1
    )
    @GeneratedValue(
        strategy = GenerationType.SEQUENCE,
        generator = "actividad_sequence"
    )
    private Integer id;

    @NotNull
    private String nombre;

    @Column(name = "miembro_id")
    @NotNull
    private Integer miembroId;

    @NotNull
    private String dia;

    @Column(name = "hora_inicio")
    @NotNull
    private String horaInicio;

    @NotNull
    private String duracion;

    @NotNull
    private String tipo;

    private String descripcion;

    private String url;

    public Actividad(){

    }

    public Actividad(String nombre,
                    Integer miembroId,
                    String dia,
                    String horaInicio,
                    String duracion,
                    String tipo,
                    String descripcion,
                    String url) {

        this.nombre = nombre;
        this.miembroId = miembroId;
        this.dia = dia;
        this.horaInicio = horaInicio;
        this.duracion = duracion;
        this.tipo = tipo;
        this.descripcion = descripcion;
        this.url = url;
    }

    public Integer getId() {
        return id;
    }

    public String getNombre() {
        return nombre;
    }

    public Integer getMiembroId() {
        return miembroId;
    }

    public String getDia() {
        return dia;
    }

    public String getHoraInicio() {
        return horaInicio;
    }

    public String getDuracion() {
        return duracion;
    }

    public String getTipo() {
        return tipo;
    }

    public String getDescripcion() {
        if(descripcion != null){
            return descripcion;
        } else {
            return "";
        }
        
    }
   
    public String getUrl() {
        return url;
    }

}