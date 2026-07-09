package tarea.tarea4.controllers;

import java.util.List;
import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;

import tarea.tarea4.models.User;
import tarea.tarea4.models.UserRepository;
import tarea.tarea4.services.AdminService;

@Controller
@RequestMapping("/admin-fotos")
@PreAuthorize("hasRole('ADMIN')")
// @PreAuthorize("hasAuthority('ROLE_ADMIN')") --> Es lo mismo!
public class AdminController {

    private final UserRepository userRepository;
    private final AdminService adminService;

    public AdminController(UserRepository userRepository, AdminService adminService) {
        this.userRepository = userRepository;
        this.adminService = adminService;
    }

    @GetMapping({"/", ""})
    public String listaFotos(Model model, @RequestParam(defaultValue = "1") int page) {
        List<User> users = userRepository.findAll();
        List<Map<String, String>> fotos = adminService.getFotos(page);
        model.addAttribute("users", users);
        model.addAttribute("data", fotos);
        model.addAttribute("page", page);
        
        return "admin";
    }

    @PostMapping("/{fotoId}/eliminar")
    public ResponseEntity<Void> postFotoEliminada(@RequestBody Map<String, String> body, @PathVariable("fotoId") String fotoId) throws Exception {
        Integer id = Integer.valueOf(fotoId);
        String logMensaje = "eliminado foto " + fotoId + " por usuario admin motivo: " + body.get("motivo");

        adminService.eliminarFoto(id);
        adminService.crearLog(logMensaje);
        
        return ResponseEntity.ok().build();
    }
}