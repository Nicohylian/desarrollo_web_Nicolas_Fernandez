package tarea.tarea4.models;

import java.time.LocalDateTime;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.SequenceGenerator;
import jakarta.persistence.Table;
import jakarta.validation.constraints.NotNull;

@Entity
@Table
public class Log {
    
    @Id
    @SequenceGenerator(
        name = "log_sequence",
        sequenceName = "log_sequence",
        allocationSize = 1
    )
    @GeneratedValue(
        strategy = GenerationType.SEQUENCE,
        generator = "log_sequence"
    )
    private Integer id;

    @NotNull
    private LocalDateTime fecha;

    @NotNull
    private String mensaje;

    public Log(){}

    public Log(LocalDateTime fecha, String mensaje){
        this.fecha = fecha;
        this.mensaje = mensaje;
    }

    public Integer getId() {
        return id;
    }

    public LocalDateTime getFecha() {
        return fecha;
    }
    
    public String getMensaje() {
        return mensaje;
    }

    public static boolean validarMensaje(String mensaje){
        if((5<= mensaje.length()) && (mensaje.length() < 200) ){
            return true;
        } else {
            return false;
        }
    }
}
