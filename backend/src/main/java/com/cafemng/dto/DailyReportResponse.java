package com.cafemng.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class DailyReportResponse {
    private LocalDate date;
    private Integer totalCustomers;
    private Double totalRevenue;
    private Integer totalBookings;
    private Integer completedBookings;
}
