package com.example.moviebackend.model;

import java.util.List;

public class Movie {
    private Long id;
    private String name;
    private String poster;
    private List<String> showtimes;
    private int ticketPrice;

    public Movie() {}

    public Movie(Long id, String name, String poster, List<String> showtimes, int ticketPrice) {
        this.id = id; this.name = name; this.poster = poster; this.showtimes = showtimes; this.ticketPrice = ticketPrice;
    }
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getPoster() { return poster; }
    public void setPoster(String poster) { this.poster = poster; }
    public List<String> getShowtimes() { return showtimes; }
    public void setShowtimes(List<String> showtimes) { this.showtimes = showtimes; }
    public int getTicketPrice() { return ticketPrice; }
    public void setTicketPrice(int ticketPrice) { this.ticketPrice = ticketPrice; }
}
