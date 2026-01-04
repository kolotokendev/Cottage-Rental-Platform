package com.example.backend.models;

public class ChangePassword {
    private String username;
    private String oldpassword;
    private String newpassword;
    private String confirmPassword;

    public ChangePassword(String username, String oldpassword, String newpassword, String confirmPassword) {
        this.username = username;
        this.oldpassword = oldpassword;
        this.newpassword = newpassword;
        this.confirmPassword = confirmPassword;
    }

    public String getUsername() {
        return username;
    }
    public void setUsername(String username) {
        this.username = username;
    }
    
    public String getOldpassword() {
        return oldpassword;
    }
    public void setOldpassword(String oldpassword) {
        this.oldpassword = oldpassword;
    }
    
    public String getNewpassword() {
        return newpassword;
    }
    public void setNewpassword(String newpassword) {
        this.newpassword = newpassword;
    }

    public String getConfirmPassword() {
        return confirmPassword;
    }
    public void setConfirmPassword(String confirmPassword) {
        this.confirmPassword = confirmPassword;
    }
    
}

