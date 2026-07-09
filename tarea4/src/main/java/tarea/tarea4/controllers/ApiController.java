package tarea.tarea4.controllers;

import java.util.List;
import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;

import tarea.tarea4.models.FinalActividad;
import tarea.tarea4.services.ApiService;

@RestController
public class ApiController {
    private final ApiService apiService;
    public ApiController(ApiService apiService){
        this.apiService = apiService;
    }

    @GetMapping("/get-actividades/{substring}")
    public Map<String, List<FinalActividad>> getActividadesEndpoint(@PathVariable("substring") String subString) {
        List<FinalActividad> actividades = apiService.getActividades(subString);
        return Map.of("data", actividades);
    }

    @PostMapping("/post-nota")
    public ResponseEntity<Void> postNotaEndpoint(@RequestBody Map<String, Integer> body) throws Exception{
        Integer actId = (Integer) body.get("actId");
        Integer nota = (Integer) body.get("nota");
        
        apiService.crearNota(actId, nota);

        return ResponseEntity.ok().build();
    }

    @GetMapping("/api/foto")
    public ResponseEntity<Map<String, Integer>> getFotos() {
        Map<String, Integer> data = apiService.getFotosData();
        ResponseEntity<Map<String, Integer>> response = ResponseEntity.ok(data);
        return response;

    }
    
}
