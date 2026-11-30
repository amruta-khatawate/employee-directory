package com.example.employee_directory_backend.request_responseDTOs;

import lombok.*;

import java.math.BigDecimal;
import java.util.Date;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class EmployeeResponseDTO {
    private Integer id;
    private String firstName;
    private String lastName;
    private String email;
    private String phone;
    private String department;
    private String designation;
    private BigDecimal salary;
    private Date joinDate;
    private String status;
    private String location;
    private Integer managerId;
    private String avatar;
}
