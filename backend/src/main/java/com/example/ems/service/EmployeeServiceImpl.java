package com.example.ems.service;

import com.example.ems.entity.Employee;
import com.example.ems.exception.ResourceNotFoundException;
import com.example.ems.repository.EmployeeRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional
public class EmployeeServiceImpl implements EmployeeService {

    private final EmployeeRepository repo;

    public EmployeeServiceImpl(EmployeeRepository repo) { this.repo = repo; }

    @Override
    public List<Employee> getAll() { return repo.findAll(); }

    @Override
    public Employee getById(Long id) {
        return repo.findById(id).orElseThrow(() -> new ResourceNotFoundException("Employee not found: " + id));
    }

    @Override
    public Employee create(Employee e) {
        normalize(e);

        // case-insensitive duplicate check
        if (repo.existsByEmailIgnoreCase(e.getEmail())) {
            throw new IllegalArgumentException("Email already exists: " + e.getEmail());
        }
        return repo.save(e);
    }

    @Override
    public Employee update(Long id, Employee e) {
        Employee existing = getById(id);
        normalize(e);

        // only check for duplicate if email is changing (case-insensitive)
        if (!existing.getEmail().equalsIgnoreCase(e.getEmail())
                && repo.existsByEmailIgnoreCase(e.getEmail())) {
            throw new IllegalArgumentException("Email already exists: " + e.getEmail());
        }

        existing.setFirstName(e.getFirstName());
        existing.setLastName(e.getLastName());
        existing.setEmail(e.getEmail());
        existing.setPhone(e.getPhone());
        existing.setDepartment(e.getDepartment());
        return repo.save(existing);
    }

    @Override
    public void delete(Long id) { repo.delete(getById(id)); }

    /** Trim/normalize incoming fields to avoid whitespace/null issues. */
    private void normalize(Employee e) {
        if (e.getFirstName() != null) e.setFirstName(e.getFirstName().trim());
        if (e.getLastName()  != null) e.setLastName(e.getLastName().trim());
        if (e.getEmail()     != null) e.setEmail(e.getEmail().trim());
        if (e.getPhone()     != null) e.setPhone(e.getPhone().trim());
        if (e.getDepartment()!= null) e.setDepartment(e.getDepartment().trim());
    }
}
