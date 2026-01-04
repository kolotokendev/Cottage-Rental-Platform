package com.example.backend.db.dao;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.List;

import com.example.backend.db.DB;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.example.backend.models.Comments;
import com.example.backend.models.Cottage;
import com.example.backend.models.CottageManage;
import com.example.backend.models.GuestInfo;

public class CottageRepo implements CottageRepoInterface {

    @Override
    public int addCottage(Cottage b) {
        try (
                Connection con = DB.source().getConnection();
                PreparedStatement stm = con.prepareStatement(
                        "insert into cottages (ownerid, name, place, services, priceOnSeason, priceOffSeason, phone, longitude, latitude, gallery) values (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)");) {
            stm.setInt(1, b.getOwnerId());
            stm.setString(2, b.getName());
            stm.setString(3, b.getPlace());
            stm.setString(4, b.getServices());
            stm.setDouble(5, b.getPriceOnSeason());
            stm.setDouble(6, b.getPriceOffSeason());
            stm.setString(7, b.getPhone());
            stm.setDouble(8, b.getLongitude());
            stm.setDouble(9, b.getLatitude());
            ObjectMapper mapper = new ObjectMapper();
            String json = mapper.writeValueAsString(b.getGallery());
            stm.setBytes(10, json.getBytes("UTF-8"));

            return stm.executeUpdate();
        } catch (Exception e) {
            return 0;
        }
    }

    @Override
    public int updateCottage(Cottage b) {
        try (
                Connection con = DB.source().getConnection();
                PreparedStatement stm = con.prepareStatement(
                        "update cottages set name = ?, place = ?, services = ?, priceOnSeason = ?, priceOffSeason = ?, phone = ?, longitude = ?, latitude = ?, gallery = ? where id = ?");) {
            stm.setString(1, b.getName());
            stm.setString(2, b.getPlace());
            stm.setString(3, b.getServices());
            stm.setDouble(4, b.getPriceOnSeason());
            stm.setDouble(5, b.getPriceOffSeason());
            stm.setString(6, b.getPhone());
            stm.setDouble(7, b.getLongitude());
            stm.setDouble(8, b.getLatitude());
            ObjectMapper mapper = new ObjectMapper();
            String json = mapper.writeValueAsString(b.getGallery());
            stm.setBytes(9, json.getBytes("UTF-8"));
            stm.setInt(10, b.getId());
            return stm.executeUpdate();
        } catch (Exception e) {
            return 0;

        }
    }

    @Override
    public Cottage getCottage(int id) {
        String sqlString = "SELECT c.id, c.ownerId, c.name, c.place, c.services, c.priceOnSeason, " +
                "c.priceOffSeason, c.phone, c.longitude, c.latitude, c.gallery, " +
                "COALESCE(c.forbidenUntil, '1900-01-01') AS forbidenUntil, " +
                "COALESCE(c.forbidenUntil, '1900-01-01') > NOW()  AS forbiden, " +
                "COALESCE(AVG(s.rating),0) AS rating FROM cottages c " +
                "LEFT JOIN reservation r ON c.id = r.cottageid " +
                "LEFT JOIN comments s ON r.id = s.reservationid " +
                "WHERE c.id = ? GROUP BY c.id";

        try (
                Connection con = DB.source().getConnection();
                PreparedStatement stm = con.prepareStatement(sqlString);) {
            stm.setInt(1, id);
            ResultSet rs = stm.executeQuery();
            DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm:ss");
            if (rs.next()) {
                String json = new String(rs.getBytes("gallery"), "UTF-8");
                ObjectMapper mapper = new ObjectMapper();
                List<String> base64List = mapper.readValue(json, new TypeReference<List<String>>() {
                });
                return new Cottage(
                        rs.getInt("id"),
                        rs.getInt("ownerid"),
                        rs.getNString("name"),
                        rs.getNString("place"),
                        rs.getNString("services"),
                        rs.getDouble("priceOnSeason"),
                        rs.getDouble("priceOffSeason"),
                        rs.getNString("phone"),
                        rs.getDouble("longitude"),
                        rs.getDouble("latitude"),
                        base64List,
                        rs.getInt("rating"),
                        rs.getTimestamp("forbidenUntil").toLocalDateTime().format(formatter) + 'Z',
                        rs.getBoolean("forbiden"));
            }
        } catch (Exception e) {
            e.printStackTrace();
        }
        return null;
    }

    @Override
    public List<Cottage> getOwnerCottage(int ownerid) {
        String sqlString = "SELECT c.id, c.ownerId, c.name, c.place, c.services, c.priceOnSeason, " +
                "c.priceOffSeason, c.phone, c.longitude, c.latitude, c.gallery, " +
                "COALESCE(c.forbidenUntil, '1900-01-01') AS forbidenUntil, " +
                "COALESCE(c.forbidenUntil, '1900-01-01') > NOW()  AS forbiden, " +
                "COALESCE(AVG(s.rating),0) AS rating FROM cottages c " +
                "LEFT JOIN reservation r ON c.id = r.cottageid " +
                "LEFT JOIN comments s ON r.id = s.reservationid " +
                "WHERE c.ownerid = ? GROUP BY c.id";
        try (
                Connection con = DB.source().getConnection();
                PreparedStatement stm = con.prepareStatement(sqlString);) {
            stm.setInt(1, ownerid);
            ResultSet rs = stm.executeQuery();
            DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm:ss");
            List<Cottage> ownerCottage = new ArrayList<>();
            while (rs.next()) {
                String json = new String(rs.getBytes("gallery"), "UTF-8");
                ObjectMapper mapper = new ObjectMapper();
                List<String> base64List = mapper.readValue(json, new TypeReference<List<String>>() {
                });
                ownerCottage.add(new Cottage(
                        rs.getInt("id"),
                        rs.getInt("ownerid"),
                        rs.getNString("name"),
                        rs.getNString("place"),
                        rs.getNString("services"),
                        rs.getDouble("priceOnSeason"),
                        rs.getDouble("priceOffSeason"),
                        rs.getNString("phone"),
                        rs.getDouble("longitude"),
                        rs.getDouble("latitude"),
                        base64List,
                        rs.getInt("rating"),
                        rs.getTimestamp("forbidenUntil").toLocalDateTime().format(formatter) + 'Z',
                        rs.getBoolean("forbiden")));
            }
            return ownerCottage;
        } catch (Exception e) {
            e.printStackTrace();
        }
        return null;
    }

    @Override
    public List<Cottage> getAllCottage() {
        String sqlString = "SELECT c.id, c.ownerId, c.name, c.place, c.services, c.priceOnSeason, " +
                "c.priceOffSeason, c.phone, c.longitude, c.latitude, c.gallery, " +
                "COALESCE(c.forbidenUntil, '1900-01-01') AS forbidenUntil, " +
                "COALESCE(c.forbidenUntil, '1900-01-01') > NOW()  AS forbiden, " +
                "COALESCE(AVG(s.rating),0) AS rating FROM cottages c " +
                "LEFT JOIN reservation r ON c.id = r.cottageid " +
                "LEFT JOIN comments s ON r.id = s.reservationid " +
                "GROUP BY c.id";
        try (
                Connection con = DB.source().getConnection();
                PreparedStatement stm = con.prepareStatement(sqlString);) {
            ResultSet rs = stm.executeQuery();
            DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm:ss");
            List<Cottage> allCottage = new ArrayList<>();
            while (rs.next()) {
                // String json = new String(rs.getBytes("gallery"), "UTF-8");
                // ObjectMapper mapper = new ObjectMapper();
                // List<String> base64List = mapper.readValue(json, new
                // TypeReference<List<String>>() {});
                allCottage.add(new Cottage(
                        rs.getInt("id"),
                        rs.getInt("ownerid"),
                        rs.getNString("name"),
                        rs.getNString("place"),
                        rs.getNString("services"),
                        rs.getDouble("priceOnSeason"),
                        rs.getDouble("priceOffSeason"),
                        rs.getNString("phone"),
                        rs.getDouble("longitude"),
                        rs.getDouble("latitude"),
                        // base64List,
                        null,
                        rs.getDouble("rating"),
                        rs.getTimestamp("forbidenUntil").toLocalDateTime().format(formatter) + 'Z',
                        rs.getBoolean("forbiden")));
            }
            return allCottage;
        } catch (Exception e) {
            e.printStackTrace();
        }
        return null;
    }

    @Override
    public List<Comments> getComments(int id) {
        String sqlString = "SELECT r.id, r.cottageid, s.comment, s.rating FROM reservation r " +
                "JOIN comments s ON r.id = s.reservationid " +
                "WHERE r.cottageid = ?";
        try (
                Connection con = DB.source().getConnection();
                PreparedStatement stm = con.prepareStatement(sqlString);) {
            stm.setInt(1, id);
            ResultSet rs = stm.executeQuery();
            List<Comments> allComments = new ArrayList<>();
            while (rs.next()) {
                allComments.add(new Comments(
                        rs.getInt("id"),
                        rs.getInt("cottageid"),
                        rs.getNString("comment"),
                        rs.getInt("rating")));
            }
            return allComments;
        } catch (Exception e) {
            e.printStackTrace();
        }
        return null;
    }

    @Override
    public List<com.example.backend.models.CottageManage> CottageManage() {
        String sqlString = "SELECT c.id, c.name, c.place, l.last_three_rating, COALESCE(AVG(s.rating), 0) AS rating, COALESCE(c.forbidenUntil, '1900-01-01') < NOW()  AS forbiden "
                +
                "FROM cottages c " +
                "LEFT JOIN reservation r ON c.id = r.cottageid " +
                "LEFT JOIN comments s ON r.id = s.reservationid " +
                "LEFT JOIN ( " +
                "SELECT cottageid, CASE " +
                "   WHEN COUNT(rating) = 3 THEN TRUE " +
                "    ELSE FALSE " +
                "    END AS last_three_rating " +
                "FROM ( " +
                "    SELECT s.id, r.cottageid, s.rating, ROW_NUMBER() OVER (PARTITION BY r.cottageid ORDER BY s.id DESC) AS rn "
                +
                "    FROM comments s " +
                "    JOIN reservation r ON s.reservationid = r.id  AND  s.rating > 0 " +
                "	 ) AS ranked " +
                "  WHERE rn <= 3 AND rating < 2 " +
                "  GROUP BY cottageid " +
                " ) AS l ON l.cottageid = c.id " +

                "GROUP BY c.id, c.name, c.place, last_three_rating";

        try (
                Connection con = DB.source().getConnection();
                PreparedStatement stm = con.prepareStatement(sqlString);) {
            ResultSet rs = stm.executeQuery();
            List<CottageManage> allCottages = new ArrayList<>();
            while (rs.next()) {
                allCottages.add(new CottageManage(
                        rs.getInt("id"),
                        rs.getString("name"),
                        rs.getString("place"),
                        rs.getBoolean("last_three_rating"),
                        rs.getDouble("rating"),
                        rs.getBoolean("forbiden")));
            }
            return allCottages;
        } catch (Exception e) {
            e.printStackTrace();
        }
        return null;
    }

    @Override
    public int forbidenCottage(Cottage c) {
        try (
                Connection con = DB.source().getConnection();
                PreparedStatement stm = con.prepareStatement(
                        "UPDATE cottages SET forbidenUntil = DATE_ADD(NOW(), INTERVAL 48 HOUR) WHERE id = ?");) {
            stm.setInt(1, c.getId());
            return stm.executeUpdate();
        } catch (Exception e) {
            e.printStackTrace();
        }
        return 0;
    }

    @Override
    public GuestInfo getGuestInfo() {
        String sqlString = "SELECT  " +
                "(SELECT count(*) FROM cottages) AS totalCottages,  " +
                "(SELECT count(*) FROM users WHERE status = 'ACTIVE' AND visitor = 'OWNER') AS totalOwners,  " +
                "(SELECT count(*) FROM users WHERE status = 'ACTIVE' AND visitor = 'TOURIST') AS totalTourist,  " +
                "(SELECT COUNT(*)  FROM reservation WHERE created >= NOW() - INTERVAL 1 DAY) AS reservation1d,  " +
                "(SELECT COUNT(*)  FROM reservation WHERE created >= NOW() - INTERVAL 7 DAY) AS reservation7d,  " +
                "(SELECT COUNT(*)  FROM reservation WHERE created >= NOW() - INTERVAL 30 DAY) AS reservation30d";

        try (
                Connection con = DB.source().getConnection();
                PreparedStatement stm = con.prepareStatement(sqlString);) {
            ResultSet rs = stm.executeQuery();
            if (rs.next()) {
                return new GuestInfo(
                        rs.getInt("totalCottages"),
                        rs.getInt("totalOwners"),
                        rs.getInt("totalTourist"),
                        rs.getInt("reservation1d"),
                        rs.getInt("reservation7d"),
                        rs.getInt("reservation30d"));
            }
        } catch (Exception e) {
            e.printStackTrace();
        }
        return null;
    }

    @Override
    public int deleteCottage(int id) {
        try (
                Connection con = DB.source().getConnection();
                PreparedStatement stm = con.prepareStatement("delete from cottages where id = ?");) {
            stm.setInt(1, id);
            return stm.executeUpdate();
        } catch (Exception e) {
            return 0;
        }
    }

}
