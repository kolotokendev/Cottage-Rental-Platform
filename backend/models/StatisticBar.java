package com.example.backend.models;

public class StatisticBar {
    private String name;
    private int month;
    private int total;
    public StatisticBar(String name, int month, int total) {
        this.name = name;
        this.month = month;
        this.total = total;
    }
    public String getName() {
        return name;
    }
    public void setName(String name) {
        this.name = name;
    }
    public int getMonth() {
        return month;
    }
    public void setMonth(int month) {
        this.month = month;
    }
    public int getTotal() {
        return total;
    }
    public void setTotal(int total) {
        this.total = total;
    }
    

}