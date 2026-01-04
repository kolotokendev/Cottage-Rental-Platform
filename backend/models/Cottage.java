package com.example.backend.models;

import java.util.List;

public class Cottage {
    private int id;
    private int ownerId;
    private String name;
    private String place;
    private String services;
    private double priceOnSeason;
    private double priceOffSeason;
    private String phone;
    private double longitude;
    private double latitude;
    private List<String> gallery;
    private double rating;
    private String forbidenUntil;
    private boolean forbiden;

    public Cottage(int id, int ownerId, String name, String place, String services, double priceOnSeason,
            double priceOffSeason, String phone, double longitude, double latitude, List<String> gallery, double rating,
            String forbidenUntil, boolean forbiden) {
        this.id = id;
        this.ownerId = ownerId;
        this.name = name;
        this.place = place;
        this.services = services;
        this.priceOnSeason = priceOnSeason;
        this.priceOffSeason = priceOffSeason;
        this.phone = phone;
        this.longitude = longitude;
        this.latitude = latitude;
        this.gallery = gallery;
        this.rating = rating;
        this.forbidenUntil = forbidenUntil;
        this.forbiden = forbiden;
    }

    public int getId() {
        return id;
    }

    public void setId(int id) {
        this.id = id;
    }

    public int getOwnerId() {
        return ownerId;
    }

    public void setOwnerId(int ownerId) {
        this.ownerId = ownerId;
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

    public String getServices() {
        return services;
    }

    public void setServices(String services) {
        this.services = services;
    }

    public double getPriceOnSeason() {
        return priceOnSeason;
    }

    public void setPriceOnSeason(double priceOnSeason) {
        this.priceOnSeason = priceOnSeason;
    }

    public double getPriceOffSeason() {
        return priceOffSeason;
    }

    public void setPriceOffSeason(double priceOffSeason) {
        this.priceOffSeason = priceOffSeason;
    }

    public String getPhone() {
        return phone;
    }

    public void setPhone(String phone) {
        this.phone = phone;
    }

    public double getLongitude() {
        return longitude;
    }

    public void setLongitude(double longitude) {
        this.longitude = longitude;
    }

    public double getLatitude() {
        return latitude;
    }

    public void setLatitude(double latitude) {
        this.latitude = latitude;
    }

    public List<String> getGallery() {
        return gallery;
    }

    public void setGallery(List<String> gallery) {
        this.gallery = gallery;
    }

    public double getRating() {
        return rating;
    }

    public void setRating(double rating) {
        this.rating = rating;
    }

    public String getForbidenUntil() {
        return forbidenUntil;
    }

    public void setForbidenUntil(String forbidenUntil) {
        this.forbidenUntil = forbidenUntil;
    }

    public boolean isForbiden() {
        return forbiden;
    }

    public void setForbiden(boolean forbiden) {
        this.forbiden = forbiden;
    }

}