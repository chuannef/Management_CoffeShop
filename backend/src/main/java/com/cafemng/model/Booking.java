package com.cafemng.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.DBRef;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Document(collection = "bookings")
public class Booking {
    
    @Id
    private String id;
    
    @DBRef
    private User user;
    
    @DBRef
    private Table table;
    
    private List<OrderItem> orderItems = new ArrayList<>();
    
    private Double totalAmount = 0.0;
    
    private BookingStatus status = BookingStatus.PENDING;
    
    private LocalDateTime bookingTime = LocalDateTime.now();
    
    private LocalDateTime completedTime;
    
    private String notes;
    
    public enum BookingStatus {
        PENDING,    // Đang chờ
        CONFIRMED,  // Đã xác nhận
        SERVING,    // Đang phục vụ
        COMPLETED,  // Hoàn thành
        CANCELLED   // Đã hủy
    }
    
    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class OrderItem {
        private String menuItemId;
        private String menuItemName;
        private Integer quantity;
        private Double price;
        private Double subtotal;
    }
}
