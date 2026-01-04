package com.example.backend.db.dao;

import com.example.backend.models.User;
import com.example.backend.models.UserManage;
import java.util.List;
import com.example.backend.models.ChangePassword;

public interface UserRepoInterface {
     public int addUser(User b);
     public int updateUser(User b);
     public int updateUserStatus(User b);
     public User getProfile(User u);
     public User getLogUser(User u);
     public int changePassword(ChangePassword u);
     public List<UserManage> getAllUsers();     
}