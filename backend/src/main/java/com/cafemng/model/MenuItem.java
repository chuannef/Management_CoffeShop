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
@Document(collection = "menu_items")
public class MenuItem {
    
    @Id
    private String id;
    
    private String name;
    
    private String description;
    
    private Double price;
    
    private String category; // Coffee, Tea, Food, Dessert, etc.
    
    private String imageUrl;
    
    private Boolean available = true;
    
    private LocalDateTime createdAt = LocalDateTime.now();
    
    private LocalDateTime updatedAt = LocalDateTime.now();
}
