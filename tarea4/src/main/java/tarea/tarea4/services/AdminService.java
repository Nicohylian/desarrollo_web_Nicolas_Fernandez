package tarea.tarea4.services;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import tarea.tarea4.models.Actividad;
import tarea.tarea4.models.ActividadRepository;
import tarea.tarea4.models.Comuna;
import tarea.tarea4.models.ComunaRepository;
import tarea.tarea4.models.Foto;
import tarea.tarea4.models.FotoRepository;
import tarea.tarea4.models.Log;
import tarea.tarea4.models.LogRepository;
import tarea.tarea4.models.Miembro;
import tarea.tarea4.models.MiembroRepository;

@Service
public class AdminService {
    private final FotoRepository fotoRepository;
    private final LogRepository logRepository;
    private final ActividadRepository actividadRepository;
    private final MiembroRepository miembroRepository;
    private final ComunaRepository comunaRepository;

    public AdminService(FotoRepository fotoRepository, 
                        LogRepository logRepository,
                        ActividadRepository actividadRepository,
                        MiembroRepository miembroRepository,
                        ComunaRepository comunaRepository){
        this.fotoRepository = fotoRepository;
        this.logRepository = logRepository;
        this.actividadRepository = actividadRepository;
        this.miembroRepository = miembroRepository;
        this.comunaRepository = comunaRepository;
    }

    public List<Map<String, String>> getFotos(int page) {
        Pageable pageable = PageRequest.of(page - 1, 10);
        List<Map<String, String>> fotosData = new ArrayList<Map<String, String>>();
        List<Foto> fotos = fotoRepository.findAllByOrderByIdDesc(pageable).getContent();

        for(Foto foto : fotos){
            Actividad actividad = actividadRepository.findById(foto.getActividadId()).get();
            Miembro miembro = miembroRepository.findById(actividad.getMiembroId()).get();
            Comuna comuna = comunaRepository.findById(miembro.getComunaId()).get();
            Map<String, String> fotoData = new HashMap<>();
            fotoData.put("id", foto.getId().toString());
            fotoData.put("url", foto.getRutaArchivo());
            fotoData.put("fechaRegistro", miembro.getFechaRegistro().toString());
            fotoData.put("comuna", comuna.getNombre());
            fotoData.put( "email", miembro.getEmail());
            if (foto.getEliminada() == 0) {
                fotoData.put("eliminada", "No");
            } else {
                fotoData.put("eliminada", "Si");
            }

            fotosData.add(fotoData);
        }
        return fotosData;
    }

    public void crearLog(String mensaje) throws Exception{
        if(Log.validarMensaje(mensaje)){
            LocalDateTime tiempoActual = LocalDateTime.now();
            Log log = new Log(tiempoActual, mensaje);
            logRepository.save(log);
        } else {
            throw new IllegalAccessException("Motivo no valido, por favor agregar motivo de minimo 5 caracteres y maximo 200");
        }
    }

    public void eliminarFoto(Integer fotoId){
        Foto foto = fotoRepository.findById(fotoId).get();
        byte eliminada = 1;
        foto.setEliminada(eliminada);

        fotoRepository.save(foto);
    }

    
}
