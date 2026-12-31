package pe.grupoexitoso.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class PageController {
    @GetMapping("/")
    public String homePage() {
        return "forward:/index.html";
    }

    @GetMapping({"/members", "/awards", "/moments", "/quotes", "/gaming", "/left4dead", "/calendar", "/admin"})
    public String applicationPage() {
        return "forward:/index.html";
    }
}
