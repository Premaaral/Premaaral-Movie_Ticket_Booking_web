package com.example.moviebackend.controller;

import com.example.moviebackend.model.Movie;
import com.example.moviebackend.service.MovieService;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/movies")
@CrossOrigin(origins = "*")
public class MovieController {
    private final MovieService movieService;
    public MovieController(MovieService movieService) { this.movieService = movieService; }

    @GetMapping
    public List<Movie> all() { return movieService.getAll(); }

    @GetMapping("/{id}")
    public Movie byId(@PathVariable Long id) { return movieService.getById(id); }
}
