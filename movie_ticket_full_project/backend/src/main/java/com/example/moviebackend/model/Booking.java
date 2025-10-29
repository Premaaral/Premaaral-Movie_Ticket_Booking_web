package com.example.moviebackend.model;

import java.time.LocalDateTime;
import java.util.List;

public class Booking {
    private String id;
    private Long movieId;
    private String movieName;
    private String showtime;
    private List<String> seats;
    private int total;
    private String customerName;
    private String customerEmail;
    private LocalDateTime bookedAt;

    public Booking() {}

    // getters and setters
    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    public Long getMovieId() { return movieId; }
    public void setMovieId(Long movieId) { this.movieId = movieId; }
    public String getMovieName() { return movieName; }
    public void setMovieName(String movieName) { this.movieName = movieName; }
    public String getShowtime() { return showtime; }
    public void setShowtime(String showtime) { this.showtime = showtime; }
    public List<String> getSeats() { return seats; }
    public void setSeats(List<String> seats) { this.seats = seats; }
    public int getTotal() { return total; }
    public void setTotal(int total) { this.total = total; }
    public String getCustomerName() { return customerName; }
    public void setCustomerName(String customerName) { this.customerName = customerName; }
    public String getCustomerEmail() { return customerEmail; }
    public void setCustomerEmail(String customerEmail) { this.customerEmail = customerEmail; }
    public LocalDateTime getBookedAt() { return bookedAt; }
    public void setBookedAt(LocalDateTime bookedAt) { this.bookedAt = bookedAt; }
}
