package com.cafemng.repository;

import com.cafemng.model.Booking;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface BookingRepository extends MongoRepository<Booking, String> {
    List<Booking> findByUserId(String userId);
    List<Booking> findByTableId(String tableId);
    List<Booking> findByStatus(Booking.BookingStatus status);
    List<Booking> findByBookingTimeBetween(LocalDateTime start, LocalDateTime end);
}
