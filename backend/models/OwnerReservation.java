package com.example.backend.models;

public class OwnerReservation {
private int id;
private String name;
private String place;
private String start;
private String end;
private String tourist;
private int person;
private int child;
private String additionalRequest;
private ReservationStatus status;

public OwnerReservation(int id, String name, String place, String start, String end, String tourist, int person,
        int child, String additionalRequest, ReservationStatus status) {
    this.id = id;
    this.name = name;
    this.place = place;
    this.start = start;
    this.end = end;
    this.tourist = tourist;
    this.person = person;
    this.child = child;
    this.additionalRequest = additionalRequest;
    this.status = status;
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
public String getTourist() {
    return tourist;
}
public void setTourist(String tourist) {
    this.tourist = tourist;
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
public String getAdditionalRequest() {
    return additionalRequest;
}
public void setAdditionalRequest(String additionalRequest) {
    this.additionalRequest = additionalRequest;
}
public ReservationStatus getStatus() {
    return status;
}
public void setStatus(ReservationStatus status) {
    this.status = status;
}



}