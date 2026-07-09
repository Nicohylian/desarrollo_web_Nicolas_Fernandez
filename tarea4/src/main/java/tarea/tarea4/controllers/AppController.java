package tarea.tarea4.controllers;

import java.util.Map;

import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;

import tarea.tarea4.services.ApiService;

@Controller
public class AppController {
    private final ApiService apiService;
    public AppController(ApiService apiService) {
        this.apiService = apiService;
    }
    
    @GetMapping("/buscador")
    public String buscadorRoute() {
        return "buscador";
    }

    @GetMapping("/estadistica-fotos")
    public String estadisticaRoute(Model model) {
        Map<String, Integer> data = apiService.getFotosData();
        model.addAttribute("totalFotos", data.get("total"));
        model.addAttribute("fotosEliminadas", data.get("eliminadas"));
        model.addAttribute("fotosActivas", data.get("validas"));
        return "estadistica";
    }
}
