package com.example.backend.controllers;
import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.backend.db.dao.UserRepo;
import com.example.backend.models.User;
import com.example.backend.models.UserManage;
import com.example.backend.models.ChangePassword;

@RestController
@RequestMapping("/users")
@CrossOrigin(origins = "http://localhost:4200/")
//@CrossOrigin(origins = {"https://192.168.88.16", "https://109.72.98.150"})
public class UsersController {


    @PostMapping("/addUser")
    public int addUser(@RequestBody User entity) {
        return new UserRepo().addUser(entity);
    }
    @PostMapping("/updateUser")
    public int updateUser(@RequestBody User entity) {
        return new UserRepo().updateUser(entity);
    }

    @PostMapping("/updateUserStatus")
    public int updateUserStatus(@RequestBody User entity) {
        return new UserRepo().updateUserStatus(entity);
    }

    @PostMapping("/getAProfile")
    public User getProfile(@RequestBody User u) {
        return new UserRepo().getProfile(u);
    }   

    @PostMapping("/getLogUser")
    public User getLogUser(@RequestBody User u) {
        return new UserRepo().getLogUser(u);
    }

    @PostMapping("/changePassword")
    public int changePassword(@RequestBody ChangePassword u) {
        return new UserRepo().changePassword(u);
    }

    @GetMapping("/getAllUsers")
    public List<UserManage> getAllUsers() {
        return new UserRepo().getAllUsers();
    }


}