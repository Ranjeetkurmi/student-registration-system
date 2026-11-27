package com.example.demo_spring_security.repo;

import com.example.demo_spring_security.entity.Student;
import org.springframework.data.jpa.repository.JpaRepository;

public interface StudentRepository
        extends JpaRepository<Student, Long> {

}
