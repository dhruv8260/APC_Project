package com.example.ems.repository;

import com.example.ems.entity.Employee;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface EmployeeRepository extends JpaRepository<Employee, Long> {

    // (kept) exact-case check
    boolean existsByEmail(String email);

    // NEW: case-insensitive duplicate check (use this in create/update)
    boolean existsByEmailIgnoreCase(String email);

    // (optional, handy if you need to fetch by email)
    // Optional<Employee> findByEmailIgnoreCase(String email);
}
