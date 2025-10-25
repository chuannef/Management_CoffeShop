package com.cafemng.controller;

import com.cafemng.model.Table;
import com.cafemng.service.TableService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/tables")
@RequiredArgsConstructor
public class TableController {
    
    private final TableService tableService;
    
    @GetMapping
    public ResponseEntity<List<Table>> getAllTables() {
        return ResponseEntity.ok(tableService.getAllTables());
    }
    
    @GetMapping("/available")
    public ResponseEntity<List<Table>> getAvailableTables() {
        return ResponseEntity.ok(tableService.getAvailableTables());
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<Table> getTableById(@PathVariable String id) {
        return ResponseEntity.ok(tableService.getTableById(id));
    }
    
    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Table> createTable(@RequestBody Table table) {
        return ResponseEntity.ok(tableService.createTable(table));
    }
    
    @PutMapping("/{id}/status")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Table> updateTableStatus(@PathVariable String id, 
                                                    @RequestBody Map<String, String> request) {
        Table.TableStatus status = Table.TableStatus.valueOf(request.get("status"));
        return ResponseEntity.ok(tableService.updateTableStatus(id, status));
    }
    
    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> deleteTable(@PathVariable String id) {
        tableService.deleteTable(id);
        return ResponseEntity.ok().build();
    }
}
