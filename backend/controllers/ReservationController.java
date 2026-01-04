package com.example.backend.controllers;

import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import com.example.backend.db.dao.ReservationRepo;
import com.example.backend.models.Comments;
import com.example.backend.models.OwnerReservation;
import com.example.backend.models.Reservation;
import com.example.backend.models.StatisticBar;
import com.example.backend.models.StatisticPie;
import com.example.backend.models.TouristActiveReservation;
import com.example.backend.models.TouristPassiveReservation;

@RestController
@RequestMapping("/reservation")
@CrossOrigin(origins = "http://localhost:4200/")
//@CrossOrigin(origins = {"https://192.168.88.16", "https://109.72.98.150"})
public class ReservationController {
    

    @GetMapping("/getCurrentReservation/{cottageid}")
    public List<Reservation> getCurrentReservation(@PathVariable int cottageid) {
    return new ReservationRepo().getCurrentReservation(cottageid);
    }
    @PostMapping("/addReservation")
    public int addReservation(@RequestBody Reservation entity) {
        return new ReservationRepo().addReservation(entity);
    }

    @GetMapping("/getStatisticBar/{ownerid}")
    public List<StatisticBar> getstatisticBar(@PathVariable int ownerid) {
    return new ReservationRepo().getstatisticBar(ownerid);
    }

    @GetMapping("/getStatisticPie/{ownerid}")
    public List<StatisticPie> getstatisticPie(@PathVariable int ownerid) {
    return new ReservationRepo().getstatisticPie(ownerid);
    }

    @GetMapping("/getTouristActiveReservation/{id}")
    public List<TouristActiveReservation> getTouristActiveReservation(@PathVariable int id) {
    return new ReservationRepo().getTouristActiveReservation(id);
    }

    @GetMapping("/getTouristPassiveReservation/{id}")
    public List<TouristPassiveReservation> getTouristPassiveReservation(@PathVariable int id) {
    return new ReservationRepo().getTouristPassiveReservation(id);
    }

    @GetMapping("/reject/{id}")
    public int reject(@PathVariable int id) {
    return new ReservationRepo().reject(id);
    }

    @PostMapping("/addComment")
    public int addComment(@RequestBody Comments entity) {
    return new ReservationRepo().addComment(entity);
    }
    
    @GetMapping("/getOwnerReservation/{id}")
    public List<OwnerReservation> getOwnerReservation(@PathVariable int id) {
    return new ReservationRepo().getOwnerReservation(id);
    }

    @PostMapping("/updateReservation")
    public int updateReservation(@RequestBody Reservation entity) {
    return new ReservationRepo().updateReservation(entity);
    }
    
}

