package com.example.backend.models;

public class CottageManage {
    private int id;
    private String name;
    private String place;
    private boolean last_three_rating;
    private double rating;
    private boolean forbiden;

    public CottageManage(int id, String name, String place, boolean last_three_rating, double rating,
            boolean forbiden) {
        this.id = id;
        this.name = name;
        this.place = place;
        this.last_three_rating = last_three_rating;
        this.rating = rating;
        this.forbiden = forbiden;
    }

    public int getId() {
        return id;
    }

    public void setId(int id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getPlace() {
        return place;
    }

    public void setPlace(String place) {
        this.place = place;
    }

    public boolean isLast_three_rating() {
        return last_three_rating;
    }

    public void setLast_three_rating(boolean last_three_rating) {
        this.last_three_rating = last_three_rating;
    }

    public double getRating() {
        return rating;
    }

    public void setRating(double rating) {
        this.rating = rating;
    }

    public boolean isForbiden() {
        return forbiden;
    }

    public void setForbiden(boolean forbiden) {
        this.forbiden = forbiden;
    }

}