package tarea.tarea4.controllers;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class AppController {
    public AppController() {
    }
    
    @GetMapping("/buscador")
    public String buscadorRoute() {
        return "buscador";
    }
}
