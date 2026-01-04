package com.example.backend.db.dao;

import java.util.List;
import com.example.backend.models.Comments;
import com.example.backend.models.Cottage;
import com.example.backend.models.CottageManage;
import com.example.backend.models.GuestInfo;

public interface CottageRepoInterface {
     public int addCottage(Cottage b);
     public int updateCottage(Cottage b);
     public Cottage getCottage(int id);
     public List<Cottage> getOwnerCottage(int ownerid);
     public List<Cottage> getAllCottage();
     public List<Comments> getComments(int id);
     public List<CottageManage> CottageManage();  
     public int forbidenCottage(Cottage c);
     public GuestInfo getGuestInfo();
     public int deleteCottage(int id);
}

