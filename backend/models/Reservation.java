package com.example.backend.models;


public class Reservation {
    private int id;
    private int touristId;
    private int cottageId;
    private String start;
    private String end;
    private int person;
    private int child;
    private ReservationStatus status;
    private String additionalRequest;
    private double invoice;
    private String creditCard;
    private String note;
    public Reservation(int id, int touristId, int cottageId, String start, String end, int person, int child,
            ReservationStatus status, String additionalRequest, double invoice, String creditCard, String note) {
        this.id = id;
        this.touristId = touristId;
        this.cottageId = cottageId;
        this.start = start;
        this.end = end;
        this.person = person;
        this.child = child;
        this.status = status;
        this.additionalRequest = additionalRequest;
        this.invoice = invoice;
        this.creditCard = creditCard;
        this.note = note;
    }
    public int getId() {
        return id;
    }
    public void setId(int id) {
        this.id = id;
    }
    public int getTouristId() {
        return touristId;
    }
    public void setTouristId(int touristId) {
        this.touristId = touristId;
    }
    public int getCottageId() {
        return cottageId;
    }
    public void setCottageId(int cottageId) {
        this.cottageId = cottageId;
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
    public int getPerson() {
        return person;
    }
    public void setPerson(int person) {
        this.person = person;
    }
    public int getChild() {
        return child;
    }
    public void setChild(int child) {
        this.child = child;
    }
    public ReservationStatus getStatus() {
        return status;
    }
    public void setStatus(ReservationStatus status) {
        this.status = status;
    }
    public String getAdditionalRequest() {
        return additionalRequest;
    }
    public void setAdditionalRequest(String additionalRequest) {
        this.additionalRequest = additionalRequest;
    }
    public double getInvoice() {
        return invoice;
    }
    public void setInvoice(double invoice) {
        this.invoice = invoice;
    }
    public String getCreditCard() {
        return creditCard;
    }
    public void setCreditCard(String creditCard) {
        this.creditCard = creditCard;
    }
    public String getNote() {
        return note;
    }
    public void setNote(String note) {
        this.note = note;
    }
    
}