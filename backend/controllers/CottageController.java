package com.example.backend.controllers;

import java.util.List;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import com.example.backend.db.dao.CottageRepo;
import com.example.backend.models.Comments;
import com.example.backend.models.Cottage;
import com.example.backend.models.CottageManage;
import com.example.backend.models.GuestInfo;


@RestController
@RequestMapping("/cottage")
@CrossOrigin(origins = "http://localhost:4200/")
//@CrossOrigin(origins = {"https://192.168.88.16", "https://109.72.98.150"})
public class CottageController {
    @PostMapping("/addCottage")
    public int addCottage(@RequestBody Cottage entity) {
        return new CottageRepo().addCottage(entity);
    }
    @PostMapping("/updateCottage")
    public int updateCottage(@RequestBody Cottage entity) {
        return new CottageRepo().updateCottage(entity);
    }

    @GetMapping("/getCottage/{id}")
    public Cottage getCottage(@PathVariable int id) {
        return new CottageRepo().getCottage(id);
    }

    @GetMapping("/getOwnerCottage/{ownerid}")
    public List<Cottage> getOwnerCottage(@PathVariable int ownerid) {
         return new CottageRepo().getOwnerCottage(ownerid);
    }

    @GetMapping("/getAllCottage")
    public List<Cottage> getAllCottage() {
        return new CottageRepo().getAllCottage();
    }

    @GetMapping("/getComments/{id}")
    public List<Comments> getComments(@PathVariable int id) {
        return new CottageRepo().getComments(id);
    }

    @GetMapping("/CottageManage")
    public List<CottageManage> CotageManage() {
        return new CottageRepo().CottageManage();
    }
  
     @PostMapping("/forbidenCottage")
    public int forbidenCottage(@RequestBody Cottage entity) {
        return new CottageRepo().forbidenCottage(entity);
    }

    @GetMapping("/getGuestInfo")
    public GuestInfo getGuestInfo() {
        return new CottageRepo().getGuestInfo();
    }

    @GetMapping("/deleteCottage/{id}")
    public int deleteCottage(@PathVariable int id) {
        return new CottageRepo().deleteCottage(id);
    }
}
