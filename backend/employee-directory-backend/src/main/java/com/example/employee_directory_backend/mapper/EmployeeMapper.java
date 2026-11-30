package com.example.employee_directory_backend.mapper;

import com.example.employee_directory_backend.model.Employee;
import com.example.employee_directory_backend.request_responseDTOs.EmployeeRequestDTO;
import com.example.employee_directory_backend.request_responseDTOs.EmployeeResponseDTO;


//used to converts your DTOs into entities and vice versa.
public class EmployeeMapper {

//    converts Request DTO to entity
    public static Employee toEntity(EmployeeRequestDTO dto){
        Employee employee = new Employee();

        employee.setFirstName(dto.getFirstName());
        employee.setLastName(dto.getLastName());
        employee.setEmail(dto.getEmail());
        employee.setPhone(dto.getPhone());
        employee.setDepartment(dto.getDepartment());
        employee.setDesignation(dto.getDesignation());
        employee.setSalary(dto.getSalary());
        employee.setJoinDate(dto.getJoinDate());
        employee.setStatus(dto.getStatus());
        employee.setLocation(dto.getLocation());
        employee.setManagerId(dto.getManagerId());
        employee.setAvatar(dto.getAvatar());

        return employee;
    }

//    Converts Entity to Response DTO
    public static EmployeeResponseDTO toResponseDto(Employee employee){
        EmployeeResponseDTO dto = new EmployeeResponseDTO();

        dto.setFirstName(employee.getFirstName());
        dto.setLastName(employee.getLastName());
        dto.setEmail(employee.getEmail());
        dto.setPhone(employee.getPhone());
        dto.setDepartment(employee.getDepartment());
        dto.setDesignation(employee.getDesignation());
        dto.setSalary(employee.getSalary());
        dto.setJoinDate(employee.getJoinDate());
        dto.setStatus(employee.getStatus());
        dto.setLocation(employee.getLocation());
        dto.setManagerId(employee.getManagerId());
        dto.setAvatar(employee.getAvatar());

        return dto;
    }
}
