package com.example.moviebackend.service;

import com.example.moviebackend.model.Movie;
import org.springframework.stereotype.Service;

import jakarta.annotation.PostConstruct;

import java.util.*;

@Service
public class MovieService {
    private final Map<Long, Movie> movies = new HashMap<>();

    @PostConstruct
    public void init() {
        movies.put(1L, new Movie(1L, "Avengers: Doomsday",
                "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd...FWU1A7JrYehNQKBm_-9-ceCoKWTAwnxaLGKKevnNX0XErC6GxkLxHAcyAwF_MQ",
                Arrays.asList("10:00 AM", "2:00 PM", "6:00 PM"), 190));
        movies.put(2L, new Movie(2L, "Avatar 3",
                "https://i.ytimg.com/vi/v6QgmSOBzkk/hq720.jpg",
                Arrays.asList("11:00 AM", "3:00 PM", "7:00 PM"), 190));
        movies.put(3L, new Movie(3L, "Joker: The Return",
                "https://example.com/joker.jpg",
                Arrays.asList("12:00 PM", "4:00 PM", "8:00 PM"), 180));
    }

    public List<Movie> getAll() { return new ArrayList<>(movies.values()); }
    public Movie getById(Long id) { return movies.get(id); }
}
