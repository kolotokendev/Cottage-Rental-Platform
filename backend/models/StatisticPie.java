package com.example.backend.models;

public class StatisticPie {
    private String name;
    private String dayOfWeek;
    private int total;
    public StatisticPie(String name, String dayOfWeek, int total) {
        this.name = name;
        this.dayOfWeek = dayOfWeek;
        this.total = total;
    }
    public String getName() {
        return name;
    }
    public void setName(String name) {
        this.name = name;
    }
    public String getDayOfWeek() {
        return dayOfWeek;
    }
    public void setDayOfWeek(String dayOfWeek) {
        this.dayOfWeek = dayOfWeek;
    }
    public int getTotal() {
        return total;
    }
    public void setTotal(int total) {
        this.total = total;
    }


    
}
