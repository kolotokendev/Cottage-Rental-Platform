package com.example.backend.models;

public class GuestInfo {
private int totalCottages;
private int totalOwners;
private int totalTourist;
private int reservation1d;
private int reservation7d;
private int reservation30d;
public GuestInfo(int totalCottages, int totalOwners, int totalTourist, int reservation1d, int reservation7d,
        int reservation30d) {
    this.totalCottages = totalCottages;
    this.totalOwners = totalOwners;
    this.totalTourist = totalTourist;
    this.reservation1d = reservation1d;
    this.reservation7d = reservation7d;
    this.reservation30d = reservation30d;
}
public int getTotalCottages() {
    return totalCottages;
}
public void setTotalCottages(int totalCottages) {
    this.totalCottages = totalCottages;
}
public int getTotalOwners() {
    return totalOwners;
}
public void setTotalOwners(int totalOwners) {
    this.totalOwners = totalOwners;
}
public int getTotalTourist() {
    return totalTourist;
}
public void setTotalTourist(int totalTourist) {
    this.totalTourist = totalTourist;
}
public int getReservation1d() {
    return reservation1d;
}
public void setReservation1d(int reservation1d) {
    this.reservation1d = reservation1d;
}
public int getReservation7d() {
    return reservation7d;
}
public void setReservation7d(int reservation7d) {
    this.reservation7d = reservation7d;
}
public int getReservation30d() {
    return reservation30d;
}
public void setReservation30d(int reservation30d) {
    this.reservation30d = reservation30d;
}



}
