package tarea.tarea4.controllers;

import java.util.List;
import java.util.Map;

import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;

import org.springframework.ui.Model;
import tarea.tarea4.models.User;
import tarea.tarea4.models.UserRepository;
import tarea.tarea4.services.AuditorService;

@Controller
@RequestMapping("/mensajes-log")
@PreAuthorize("hasAnyRole('ADMIN', 'AUDITOR')")
public class AuditorController {

    private final UserRepository userRepository;
    private final AuditorService auditorService;

    public AuditorController(UserRepository userRepository, AuditorService auditorService) {
        this.userRepository = userRepository;
        this.auditorService = auditorService;
    }

    @GetMapping({"/", ""})
    public String listaMensajes(@RequestParam(defaultValue="1") int page, Model model){
        List<User> users = userRepository.findAll();
        List<Map<String, String>> data = auditorService.getMensajes(page);
        model.addAttribute("user", users);
        model.addAttribute("data", data);
        model.addAttribute("page", page);
        return "auditor";
    }

    
}
