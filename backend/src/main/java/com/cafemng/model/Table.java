package com.cafemng.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Document(collection = "tables")
public class Table {
    
    @Id
    private String id;
    
    private Integer tableNumber;
    
    private Integer capacity; // Số chỗ ngồi
    
    private TableStatus status = TableStatus.AVAILABLE;
    
    private LocalDateTime createdAt = LocalDateTime.now();
    
    private LocalDateTime updatedAt = LocalDateTime.now();
    
    public enum TableStatus {
        AVAILABLE,      // Chưa có khách
        OCCUPIED,       // Đã có khách
        RESERVED,       // Đã đặt trước
        PAID            // Đã thanh toán
    }
}
