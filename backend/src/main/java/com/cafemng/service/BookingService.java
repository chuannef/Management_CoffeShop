package com.cafemng.service;

import com.cafemng.dto.DailyReportResponse;
import com.cafemng.model.Booking;
import com.cafemng.model.Table;
import com.cafemng.model.User;
import com.cafemng.repository.BookingRepository;
import com.cafemng.repository.TableRepository;
import com.cafemng.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

@Service
@RequiredArgsConstructor
@Slf4j
public class BookingService {
    
    private final BookingRepository bookingRepository;
    private final TableRepository tableRepository;
    private final UserRepository userRepository;
    
    public Booking createBooking(Booking booking) {
        // Validate table is available
        Table table = tableRepository.findById(booking.getTable().getId())
                .orElseThrow(() -> new RuntimeException("Table not found"));
        
        if (table.getStatus() != Table.TableStatus.AVAILABLE) {
            throw new RuntimeException("Table is not available");
        }
        
        // Update table status
        table.setStatus(Table.TableStatus.OCCUPIED);
        tableRepository.save(table);
        
        // Calculate total amount
        double total = booking.getOrderItems().stream()
                .mapToDouble(Booking.OrderItem::getSubtotal)
                .sum();
        booking.setTotalAmount(total);
        booking.setStatus(Booking.BookingStatus.CONFIRMED);
        
        return bookingRepository.save(booking);
    }
    
    public List<Booking> getAllBookings() {
        return bookingRepository.findAll();
    }
    
    public List<Booking> getUserBookings(String userId) {
        return bookingRepository.findByUserId(userId);
    }
    
    public Booking getBookingById(String id) {
        return bookingRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Booking not found"));
    }
    
    public Booking updateBooking(String id, Booking updatedBooking) {
        Booking booking = getBookingById(id);
        
        // Update order items
        booking.setOrderItems(updatedBooking.getOrderItems());
        
        // Recalculate total amount
        double total = booking.getOrderItems().stream()
                .mapToDouble(Booking.OrderItem::getSubtotal)
                .sum();
        booking.setTotalAmount(total);
        
        return bookingRepository.save(booking);
    }
    
    public Booking updateBookingStatus(String id, Booking.BookingStatus status) {
        Booking booking = getBookingById(id);
        booking.setStatus(status);
        
        if (status == Booking.BookingStatus.COMPLETED) {
            booking.setCompletedTime(LocalDateTime.now());
            // Update table status to PAID
            Table table = booking.getTable();
            table.setStatus(Table.TableStatus.PAID);
            tableRepository.save(table);
        } else if (status == Booking.BookingStatus.CANCELLED) {
            // Free up the table
            Table table = booking.getTable();
            table.setStatus(Table.TableStatus.AVAILABLE);
            tableRepository.save(table);
        }
        
        return bookingRepository.save(booking);
    }
    
    public DailyReportResponse getDailyReport(LocalDate date) {
        LocalDateTime startOfDay = date.atStartOfDay();
        LocalDateTime endOfDay = date.atTime(LocalTime.MAX);
        
        List<Booking> bookings = bookingRepository.findByBookingTimeBetween(startOfDay, endOfDay);
        
        int totalBookings = bookings.size();
        int completedBookings = (int) bookings.stream()
                .filter(b -> b.getStatus() == Booking.BookingStatus.COMPLETED)
                .count();
        
        double totalRevenue = bookings.stream()
                .filter(b -> b.getStatus() == Booking.BookingStatus.COMPLETED)
                .mapToDouble(Booking::getTotalAmount)
                .sum();
        
        // Count unique customers
        Set<String> uniqueCustomers = new HashSet<>();
        bookings.forEach(b -> uniqueCustomers.add(b.getUser().getId()));
        
        return new DailyReportResponse(
                date,
                uniqueCustomers.size(),
                totalRevenue,
                totalBookings,
                completedBookings
        );
    }
    
    /**
     * Auto-cancel PENDING bookings older than 5 minutes (300 seconds)
     * Runs every 60 seconds
     */
    @Scheduled(fixedRate = 60000)
    public void autoCancelExpiredBookings() {
        LocalDateTime fiveMinutesAgo = LocalDateTime.now().minusSeconds(300);
        
        List<Booking> pendingBookings = bookingRepository.findAll().stream()
                .filter(b -> b.getStatus() == Booking.BookingStatus.PENDING)
                .filter(b -> b.getBookingTime().isBefore(fiveMinutesAgo))
                .toList();
        
        for (Booking booking : pendingBookings) {
            log.info("Auto-cancelling expired booking ID: {} (created at: {})", 
                    booking.getId(), booking.getBookingTime());
            
            booking.setStatus(Booking.BookingStatus.CANCELLED);
            
            // Free up the table
            Table table = booking.getTable();
            table.setStatus(Table.TableStatus.AVAILABLE);
            tableRepository.save(table);
            
            bookingRepository.save(booking);
        }
        
        if (!pendingBookings.isEmpty()) {
            log.info("Auto-cancelled {} expired bookings", pendingBookings.size());
        }
    }
}
