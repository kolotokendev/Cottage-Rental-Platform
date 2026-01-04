package com.example.backend.models;

public class TouristPassiveReservation {
    private int id;
    private String start;
    private String name;
    private String comment;
    private int rating;
    private ReservationStatus status;
    public TouristPassiveReservation(int id, String start, String name, String comment, int rating,
            ReservationStatus status) {
        this.id = id;
        this.start = start;
        this.name = name;
        this.comment = comment;
        this.rating = rating;
        this.status = status;
    }
    public int getId() {
        return id;
    }
    public void setId(int id) {
        this.id = id;
    }
    public String getStart() {
        return start;
    }
    public void setStart(String start) {
        this.start = start;
    }
    public String getName() {
        return name;
    }
    public void setName(String name) {
        this.name = name;
    }
    public String getComment() {
        return comment;
    }
    public void setComment(String comment) {
        this.comment = comment;
    }
    public int getRating() {
        return rating;
    }
    public void setRating(int rating) {
        this.rating = rating;
    }
    public ReservationStatus getStatus() {
        return status;
    }
    public void setStatus(ReservationStatus status) {
        this.status = status;
    }


    
}
    
