package tarea.tarea4.models;

public class FinalActividad {

    private Integer id;

    private String nombre;

    private String miembro;

    private String dia;

    private String horaInicio;

    private String duracion;

    private String tipo;

    private String descripcion;

    private String url;

    private Integer nota;

    private String comuna;

    public FinalActividad(){
    }

    public FinalActividad(Integer id,
                    String nombre,
                    String miembro,
                    String dia,
                    String horaInicio,
                    String duracion,
                    String tipo,
                    String descripcion,
                    String url,
                    Integer nota,
                    String comuna) {
        this.id = id;
        this.nombre = nombre;
        this.miembro = miembro;
        this.dia = dia;
        this.horaInicio = horaInicio;
        this.duracion = duracion;
        this.tipo = tipo;
        this.descripcion = descripcion;
        this.url = url;
        this.nota = nota;
        this.comuna = comuna;
    }

    public Integer getId() {
        return id;
    }

    public String getNombre() {
        return nombre;
    }

    public String getMiembro() {
        return miembro;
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
        return descripcion;
    }
   
    public String getUrl() {
        return url;
    }

    public Integer getNota() {
        return nota;
    }

    public String getComuna() {
        return comuna;
    }

}
