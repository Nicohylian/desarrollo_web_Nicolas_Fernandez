package tarea.tarea4.services;

import org.springframework.stereotype.Service;
import java.util.List;
import java.util.ArrayList;
import java.util.Optional;

import tarea.tarea4.models.ActividadRepository;
import tarea.tarea4.models.ComunaRepository;
import tarea.tarea4.models.MiembroRepository;
import tarea.tarea4.models.NotaRepository;
import tarea.tarea4.models.Comuna;
import tarea.tarea4.models.Miembro;
import tarea.tarea4.models.Nota;
import tarea.tarea4.models.FinalActividad;
import tarea.tarea4.models.Actividad;

@Service
public class ApiService {
    private final ActividadRepository actividadRepository;
    private final ComunaRepository comunaRepository;
    private final MiembroRepository miembroRepository;
    private final NotaRepository notaRepository;
    
    public ApiService(ActividadRepository actividadRepository, 
        ComunaRepository comunaRepository, 
        MiembroRepository miembroRepository,
        NotaRepository notaRepository){
        this.actividadRepository = actividadRepository;
        this.comunaRepository = comunaRepository;
        this.miembroRepository = miembroRepository;
        this.notaRepository = notaRepository;
    }

    public List<FinalActividad> getActividades(String subString){
        List<Actividad> actividades = actividadRepository.findAll();
        List<FinalActividad> actividadesFinales = new ArrayList<FinalActividad>();

        for(Actividad act : actividades){
            Miembro miembro = miembroRepository.findById(act.getMiembroId()).get();
            Comuna comuna = comunaRepository.findById(miembro.getComunaId()).get();

            if(act.getNombre().toLowerCase().contains(subString.toLowerCase()) || act.getDescripcion().toLowerCase().contains(subString.toLowerCase()) || comuna.getNombre().toLowerCase().contains(subString.toLowerCase())){
                Optional<Nota> notaOption = notaRepository.findByActividadId(act.getId());
                Integer nota = 0;
                if(notaOption.isPresent()){
                   nota = notaOption.get().getNota(); 
                }

                FinalActividad actividad = new FinalActividad(act.getId(),
                                                            act.getNombre(),
                                                            miembro.getNombre(),
                                                            act.getDia(),
                                                            act.getHoraInicio(),
                                                            act.getDuracion(),
                                                            act.getTipo(),
                                                            act.getDescripcion(),
                                                            act.getUrl(),
                                                            nota,
                                                            comuna.getNombre());

                actividadesFinales.add(actividad);
            }
        }

        return actividadesFinales;
    }

    public void crearNota(Integer actId, Integer valor) throws Exception {

        if(Nota.notaValida(valor)){
            Optional<Nota> notaOption =  notaRepository.findByActividadId(actId);
            Nota nota;
            if(notaOption.isPresent()){
                nota = notaOption.get();
                nota.setNota(valor);
            } else {
                nota = new Nota(actId, valor);
            }
            notaRepository.save(nota);
            System.out.println("Nota guardada exitosamente.");
        } else {
            throw new IllegalArgumentException("Nota validacion fallida.");
        }

    }
}
