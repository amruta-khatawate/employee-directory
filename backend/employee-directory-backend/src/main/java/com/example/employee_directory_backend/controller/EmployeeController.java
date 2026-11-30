package com.example.employee_directory_backend.controller;

import com.example.employee_directory_backend.model.Employee;
import com.example.employee_directory_backend.request_responseDTOs.EmployeeRequestDTO;
import com.example.employee_directory_backend.request_responseDTOs.EmployeeResponseDTO;
import com.example.employee_directory_backend.service.EmployeeService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.support.ResourceTransactionManager;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin
//@RequestMapping("/api")
public class EmployeeController {

//    private final ResourceTransactionManager resourceTransactionManager;
    private EmployeeService employeeService;

    @Autowired
    public EmployeeController(EmployeeService employeeService){
        this.employeeService = employeeService;
//        this.resourceTransactionManager = resourceTransactionManager;
    }

    @GetMapping("/employees")
    public ResponseEntity<List<EmployeeResponseDTO>> getEmployees(){
        return new ResponseEntity<>(employeeService.getEmployees(), HttpStatus.OK);

    }

    @GetMapping("/employee/{id}")
    public ResponseEntity<EmployeeResponseDTO> getEmployeeById(@PathVariable int id){
        EmployeeResponseDTO Employee = employeeService.getEmployeeById(id);
        return ResponseEntity.status(HttpStatus.OK)
                .body(Employee);
    }

    @DeleteMapping("/employee/{id}")
    public ResponseEntity<Void> deleteEmployeeById(@PathVariable int id){
        employeeService.deleteEmployeeById(id);

        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }

    @PostMapping("/employee")
    public ResponseEntity<EmployeeResponseDTO> createEmployee(@Valid @RequestBody EmployeeRequestDTO employeeRequestDTO){
        EmployeeResponseDTO employee = employeeService.createEmployee(employeeRequestDTO);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(employee);
    }

    @PutMapping("/employee/{id}")
    public ResponseEntity<EmployeeResponseDTO> updateEmployeeById(@Valid @RequestBody EmployeeRequestDTO employeeRequestDTO, @PathVariable int id){
        EmployeeResponseDTO updatedEmployee = employeeService.updateEmployee(id, employeeRequestDTO);
        return ResponseEntity.status(HttpStatus.OK)
                .body(updatedEmployee);
    }
}
