package tarea.tarea4.controllers;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.ui.Model;

import jakarta.servlet.RequestDispatcher;
import jakarta.servlet.http.HttpServletRequest;

@Controller
public class ErrorController {
  @GetMapping("/forbidden")
  public String forbidden() {
    return "forbidden";
  }

  @GetMapping("/error")
  public String error(Model model,HttpServletRequest request) {
    Object status = request.getAttribute(
      RequestDispatcher.ERROR_STATUS_CODE
    );

    model.addAttribute("status", status);

    return "error";    
  }
}


