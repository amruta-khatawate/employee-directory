package com.example.employee_directory_backend.request_responseDTOs;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Positive;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.util.Date;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class EmployeeRequestDTO {
    @NotBlank(message = "First name is required.")
    private String firstName;
    private String lastName;
    @Email(message = "Please provide valid email.")
    @NotBlank(message = "Email is required")
    private String email;
    @NotBlank(message = "phone is required.")
    private String phone;
    private String department;
    private String designation;
    @Positive(message = "Salary must be positive")
    private BigDecimal salary;
    private Date joinDate;
    private String status;
    private String location;
    private Integer managerId;
    private String avatar;
}
