package com.cafemng.service;

import com.cafemng.model.Table;
import com.cafemng.repository.TableRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class TableService {
    
    private final TableRepository tableRepository;
    
    public List<Table> getAllTables() {
        return tableRepository.findAll();
    }
    
    public List<Table> getAvailableTables() {
        return tableRepository.findByStatus(Table.TableStatus.AVAILABLE);
    }
    
    public Table getTableById(String id) {
        return tableRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Table not found"));
    }
    
    public Table createTable(Table table) {
        if (tableRepository.existsByTableNumber(table.getTableNumber())) {
            throw new RuntimeException("Table number already exists");
        }
        table.setCreatedAt(LocalDateTime.now());
        table.setUpdatedAt(LocalDateTime.now());
        return tableRepository.save(table);
    }
    
    public Table updateTableStatus(String id, Table.TableStatus status) {
        Table table = getTableById(id);
        table.setStatus(status);
        table.setUpdatedAt(LocalDateTime.now());
        return tableRepository.save(table);
    }
    
    public void deleteTable(String id) {
        tableRepository.deleteById(id);
    }
}
