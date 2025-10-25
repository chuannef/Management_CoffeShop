package com.cafemng.repository;

import com.cafemng.model.Table;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface TableRepository extends MongoRepository<Table, String> {
    Optional<Table> findByTableNumber(Integer tableNumber);
    List<Table> findByStatus(Table.TableStatus status);
    Boolean existsByTableNumber(Integer tableNumber);
}
