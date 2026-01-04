package com.example.backend.db.dao;

import java.util.List;
import com.example.backend.models.Comments;
import com.example.backend.models.OwnerReservation;
import com.example.backend.models.Reservation;
import com.example.backend.models.StatisticBar;
import com.example.backend.models.StatisticPie;
import com.example.backend.models.TouristActiveReservation;
import com.example.backend.models.TouristPassiveReservation;

public interface ReservationRepoInterface {
     public List<Reservation> getCurrentReservation(int id);
     public int addReservation(Reservation r);
     public List<StatisticBar> getstatisticBar(int id);
     public List<StatisticPie> getstatisticPie(int id);
     public List<TouristActiveReservation> getTouristActiveReservation(int id);
     public List<TouristPassiveReservation> getTouristPassiveReservation(int id);
     public int reject(int id);
     public int addComment(Comments c);
     public List<OwnerReservation> getOwnerReservation(int id);
     public int updateReservation(Reservation r);
}

