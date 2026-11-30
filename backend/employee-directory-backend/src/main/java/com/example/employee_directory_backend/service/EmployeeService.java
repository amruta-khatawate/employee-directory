package com.example.employee_directory_backend.service;

import com.example.employee_directory_backend.exception.DuplicateEmailException;
import com.example.employee_directory_backend.exception.EmployeeNotFoundException;
import com.example.employee_directory_backend.mapper.EmployeeMapper;
import com.example.employee_directory_backend.model.Employee;
import com.example.employee_directory_backend.repository.EmployeeRepository;
import com.example.employee_directory_backend.request_responseDTOs.EmployeeRequestDTO;
import com.example.employee_directory_backend.request_responseDTOs.EmployeeResponseDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatusCode;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class EmployeeService {

    private EmployeeRepository employeeRepository;

    @Autowired
    public EmployeeService(EmployeeRepository employeeRepository){
        this.employeeRepository = employeeRepository;
    }

    public List<EmployeeResponseDTO> getEmployees() {
       List<EmployeeResponseDTO> Employees =  employeeRepository.findAll()
                                            .stream()
                                            .map(EmployeeMapper::toResponseDto)
                                            .toList();
        return Employees;
    }

    public EmployeeResponseDTO getEmployeeById(int id) {
       Employee employee =  employeeRepository.findById(id)
                .orElseThrow( () -> new EmployeeNotFoundException("Employee not found with id:" + id)
                );
       return EmployeeMapper.toResponseDto(employee);
    }

    public void deleteEmployeeById(int id) {

         Employee employee = employeeRepository.findById(id).orElseThrow( () ->
                 new EmployeeNotFoundException("Employee not found with id:" + id)
         );

         employeeRepository.delete(employee);

    }

    public EmployeeResponseDTO createEmployee(EmployeeRequestDTO requestDto) {
        String employeeEmail = requestDto.getEmail();
        if(employeeRepository.existsByEmail(employeeEmail)){
            throw new DuplicateEmailException("Employee with email already exists");
        }
        Employee employee = EmployeeMapper.toEntity(requestDto);
        Employee savedEmployee = employeeRepository.save(employee);
        return EmployeeMapper.toResponseDto(savedEmployee);
    }

    public EmployeeResponseDTO updateEmployee(int id, EmployeeRequestDTO requestDTO) {
        Employee currentEmployee = employeeRepository.findById(id).orElseThrow(
                () -> new EmployeeNotFoundException("Employee not found with id:" + id)
        );

        currentEmployee.setFirstName(requestDTO.getFirstName());
        currentEmployee.setLastName(requestDTO.getLastName());
        currentEmployee.setEmail(requestDTO.getEmail());
        currentEmployee.setPhone(requestDTO.getPhone());
        currentEmployee.setDepartment(requestDTO.getDepartment());
        currentEmployee.setDesignation(requestDTO.getDesignation());
        currentEmployee.setSalary(requestDTO.getSalary());
        currentEmployee.setJoinDate(requestDTO.getJoinDate());
        currentEmployee.setStatus(requestDTO.getStatus());
        currentEmployee.setLocation(requestDTO.getLocation());
        currentEmployee.setManagerId(requestDTO.getManagerId());
        currentEmployee.setAvatar(requestDTO.getAvatar());


        Employee updatedEmployee = employeeRepository.save(currentEmployee);

        return EmployeeMapper.toResponseDto(updatedEmployee);
    }
}
