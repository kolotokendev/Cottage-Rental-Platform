package com.example.backend.db.dao;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;
import com.example.backend.db.DB;
import com.example.backend.models.AesEncryptor;
import com.example.backend.models.ChangePassword;
import com.example.backend.models.Sex;
import com.example.backend.models.User;
import com.example.backend.models.UserManage;
import com.example.backend.models.Visitor;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.example.backend.models.Status;


public class UserRepo implements UserRepoInterface{

    @Override
    public int addUser(User u) {
        try (
            Connection con = DB.source().getConnection();
            PreparedStatement stm = con.prepareStatement("insert into users (username,password,firstName,lastName,sex,address,phone,email,creditCard,visitor,picture,status) values (?,?,?,?,?,?,?,?,?,?,?,?)");
            ) 
            {
            stm.setString(1, u.getUsername());
            stm.setString(2, AesEncryptor.encrypt(u.getPassword()));
            stm.setString(3, u.getFirstName());
            stm.setString(4, u.getLastName());
            stm.setString(5, u.getSex().name());
            stm.setString(6, u.getAddress());
            stm.setString(7, u.getPhone());
            stm.setString(8, u.getEmail());
            stm.setString(9, u.getCreditCard());
            stm.setString(10, u.getVisitor().name());

            ObjectMapper mapper = new ObjectMapper();
            String json = mapper.writeValueAsString(u.getPicture());
            stm.setBytes(11, json.getBytes("UTF-8"));
            stm.setString(12, u.getStatus().name());

            return stm.executeUpdate();
            } 
        catch (Exception e) {
              e.printStackTrace();
            }
        return 0;
    }

    @Override
    public User getProfile(User u) {
    
         try (
            Connection con = DB.source().getConnection();
            PreparedStatement stm = con.prepareStatement("select * from users where username = ?");
            ) 
            {
               stm.setString(1, u.getUsername());
               ResultSet rs = stm.executeQuery();
               if(rs.next()){
                
               if (!AesEncryptor.decrypt(rs.getString("password")).equals(u.getPassword())) {
                  return null;
                
               }

                String json = new String(rs.getBytes("picture"), "UTF-8");
                ObjectMapper mapper = new ObjectMapper();
                String base64List = mapper.readValue(json, new TypeReference<String>() {});

                return new User(
                rs.getInt("id"),
                rs.getString("username"),
                AesEncryptor.decrypt(rs.getString("password")),
                rs.getString("firstName"),
                rs.getString("lastName"),
                Sex.valueOf(rs.getString("sex")),
                rs.getString("address"),
                rs.getString("phone"),
                rs.getString("email"),
                rs.getString("creditCard"),
                Visitor.valueOf(rs.getString("visitor")),
                base64List,
                Status.valueOf(rs.getString("status"))
                );
            }
            } 
        catch (Exception e) {
              e.printStackTrace();
            }
        return null;
    }

    @Override
    public int changePassword(ChangePassword u) {
        try (
            Connection con = DB.source().getConnection();
            PreparedStatement stm = con.prepareStatement("update users set password = ? where username = ?");
            ) 
            {
            stm.setString(1, AesEncryptor.encrypt(u.getNewpassword()));
            stm.setString(2, u.getUsername());
            return stm.executeUpdate();
            } 
        catch (SQLException e) {
              e.printStackTrace();
            }
        return 0;
    }

    @Override
    public int updateUser(User u) {
        try (
            Connection con = DB.source().getConnection();
            PreparedStatement stm = con.prepareStatement("update users set firstName = ?, lastName = ?, sex = ?, address = ?, phone = ?, email = ?, creditCard = ?, visitor = ?, picture = ? where username = ?");
            ) 
            {
            stm.setString(1, u.getFirstName());
            stm.setString(2, u.getLastName());
            stm.setString(3, u.getSex().name());
            stm.setString(4, u.getAddress());
            stm.setString(5, u.getPhone());
            stm.setString(6, u.getEmail());
            stm.setString(7, u.getCreditCard());
            stm.setString(8, u.getVisitor().name());

           ObjectMapper mapper = new ObjectMapper();
            String json = mapper.writeValueAsString(u.getPicture());
            stm.setBytes(9, json.getBytes("UTF-8"));

      
            stm.setString(10, u.getUsername());

            return stm.executeUpdate();
            } 
        catch (Exception e) {
              e.printStackTrace();
            }
        return 0;
    }

    @Override
    public List<UserManage> getAllUsers() {
        String sqlString = "SELECT id, username, firstname, lastname, address, status, status = 'ACTIVE' AS activated FROM users WHERE visitor in ('TOURIST','OWNER')";

        try (
        Connection con = DB.source().getConnection();
        PreparedStatement stm = con.prepareStatement(sqlString);
        ) 
        {   
            ResultSet rs = stm.executeQuery();
            List<UserManage> allUsers = new ArrayList<>();
            while(rs.next()){
            allUsers.add(new UserManage(
            rs.getInt("id"),
            rs.getString("username"),
            rs.getString("firstname"),
            rs.getString("lastname"),
            rs.getString("address"),
            Status.valueOf(rs.getString("status")),
            rs.getBoolean("activated")
            ));
        }
            return allUsers;
            }
        catch (Exception e) {
              e.printStackTrace();
        }
        return null;
    }

    @Override
    public int updateUserStatus(User u) {
        try (
            Connection con = DB.source().getConnection();
            PreparedStatement stm = con.prepareStatement("update users set status = ? where username = ?");
            ) 
            {
            stm.setString(1, u.getStatus().name());
            stm.setString(2, u.getUsername());

            return stm.executeUpdate();
            } 
        catch (Exception e) {
              e.printStackTrace();
            }
        return 0;
    }

    @Override
    public User getLogUser(User u) {
        try (
            Connection con = DB.source().getConnection();
            PreparedStatement stm = con.prepareStatement("select * from users where username = ?");
            ) 
            {
               stm.setString(1, u.getUsername());
               ResultSet rs = stm.executeQuery();
               if(rs.next()){
                
                String json = new String(rs.getBytes("picture"), "UTF-8");
                ObjectMapper mapper = new ObjectMapper();
                String base64List = mapper.readValue(json, new TypeReference<String>() {});

                return new User(
                rs.getInt("id"),
                rs.getString("username"),
                "M4secure$",
                rs.getString("firstName"),
                rs.getString("lastName"),
                Sex.valueOf(rs.getString("sex")),
                rs.getString("address"),
                rs.getString("phone"),
                rs.getString("email"),
                rs.getString("creditCard"),
                Visitor.valueOf(rs.getString("visitor")),
                base64List,
                Status.valueOf(rs.getString("status"))
                );
            }
            } 
        catch (Exception e) {
              e.printStackTrace();
            }
        return null;
    }


}

