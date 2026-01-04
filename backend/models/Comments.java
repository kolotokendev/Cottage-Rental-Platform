package com.example.backend.models;


public class Comments {
    private int id;
    private int reservationid;
    private String comment;
    private int rating;
    public Comments(int id, int reservationid, String comment, int rating) {
        this.id = id;
        this.reservationid = reservationid;
        this.comment = comment;
        this.rating = rating;
    }
    public int getId() {
        return id;
    }
    public void setId(int id) {
        this.id = id;
    }
    public int getReservationid() {
        return reservationid;
    }
    public void setReservationid(int reservationid) {
        this.reservationid = reservationid;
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
    

    
}
