package tarea.tarea4.services;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import tarea.tarea4.models.Log;
import tarea.tarea4.models.LogRepository;

@Service
public class AuditorService {

    private final LogRepository logRepository;
    
    public AuditorService(LogRepository logRepository){
        this.logRepository = logRepository;
    }

    public List<Map<String, String>> getMensajes(int page){
        List<Map<String, String>> listaMensajes = new ArrayList<Map<String, String>>();
        Pageable pageable = PageRequest.of(page - 1, 50);
        List<Log> logs = logRepository.findAllByOrderByFechaDesc(pageable).getContent();

        for(Log log : logs){
            Map<String, String> logData = new HashMap<>();
            logData.put("id", log.getId().toString());
            logData.put("mensaje", log.getMensaje());
            logData.put("fecha", log.getFecha().toString());
            listaMensajes.add(logData);
        }

        return listaMensajes;
        
    }
}
