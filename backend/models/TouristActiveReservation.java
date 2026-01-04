package com.example.backend.models;

public class TouristActiveReservation {
    private int id;
    private String start;
    private String end;
    private String name;
    private String place;
    private ReservationStatus status;
    private String note;
    private boolean reject;
    public TouristActiveReservation(int id, String start, String end, String name, String place,
            ReservationStatus status, String note, boolean reject) {
        this.id = id;
        this.start = start;
        this.end = end;
        this.name = name;
        this.place = place;
        this.status = status;
        this.note = note;
        this.reject = reject;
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
    public String getEnd() {
        return end;
    }
    public void setEnd(String end) {
        this.end = end;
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
    public ReservationStatus getStatus() {
        return status;
    }
    public void setStatus(ReservationStatus status) {
        this.status = status;
    }
    public String getNote() {
        return note;
    }
    public void setNote(String note) {
        this.note = note;
    }
    public boolean isReject() {
        return reject;
    }
    public void setReject(boolean reject) {
        this.reject = reject;
    }


}