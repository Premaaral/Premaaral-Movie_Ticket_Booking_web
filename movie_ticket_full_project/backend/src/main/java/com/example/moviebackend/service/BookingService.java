package com.example.moviebackend.service;

import com.example.moviebackend.model.Booking;
import com.example.moviebackend.model.Movie;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.*;

@Service
public class BookingService {
    private final Map<String, Booking> bookings = new HashMap<>();
    private final MovieService movieService;

    public BookingService(MovieService movieService) { this.movieService = movieService; }

    public Booking createBooking(Booking booking) {
        // simple id
        String id = UUID.randomUUID().toString();
        booking.setId(id);
        booking.setBookedAt(LocalDateTime.now());
        // fill movie name & compute total if not set
        Movie m = movieService.getById(booking.getMovieId());
        if (m != null) booking.setMovieName(m.getName());
        if (booking.getTotal() == 0 && m != null && booking.getSeats() != null) {
            booking.setTotal(m.getTicketPrice() * booking.getSeats().size());
        }
        bookings.put(id, booking);
        return booking;
    }

    public Booking getBooking(String id) { return bookings.get(id); }
}
