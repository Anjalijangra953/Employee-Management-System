package com.project.ems.dto;


import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class EmployeeDto {      // to transfer data between client and server

    private Long id;
    private String firstname;
    private String lastname;
    private String email;
}
