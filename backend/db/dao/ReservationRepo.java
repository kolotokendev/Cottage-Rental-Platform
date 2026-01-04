package com.example.backend.db.dao;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.List;
import com.example.backend.db.DB;
import com.example.backend.models.StatisticBar;
import com.example.backend.models.StatisticPie;
import com.example.backend.models.TouristActiveReservation;
import com.example.backend.models.TouristPassiveReservation;
import com.example.backend.models.Comments;
import com.example.backend.models.Reservation;
import com.example.backend.models.ReservationStatus;
import com.example.backend.models.OwnerReservation;

public class ReservationRepo implements ReservationRepoInterface {

    @Override
    public List<Reservation> getCurrentReservation(int cottageid) {
        try (
                Connection con = DB.source().getConnection();
                // PreparedStatement stm = con.prepareStatement("select * from reservation where
                // start > CURDATE() and status != 'REJECT' and cottageid = ?");
                PreparedStatement stm = con
                        .prepareStatement("select * from reservation where status != 'REJECT' and cottageid = ?");) {
            stm.setInt(1, cottageid);
            ResultSet rs = stm.executeQuery();
            List<Reservation> allReservation = new ArrayList<>();
            while (rs.next()) {
                DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm:ss");
                allReservation.add(new Reservation(
                        rs.getInt("id"),
                        rs.getInt("touristId"),
                        rs.getInt("cottageId"),
                        rs.getTimestamp("start").toLocalDateTime().format(formatter) + 'Z',
                        rs.getTimestamp("end").toLocalDateTime().format(formatter) + 'Z',
                        rs.getInt("person"),
                        rs.getInt("child"),
                        ReservationStatus.valueOf(rs.getString("status")),
                        rs.getString("additionalRequest"),
                        rs.getDouble("invoice"),
                        rs.getString("creditCard"),
                        rs.getString("note")));

            }
            return allReservation;
        } catch (Exception e) {
            e.printStackTrace();
        }
        return null;
    }

    @Override
    public int addReservation(Reservation r) {
        try (
                Connection con = DB.source().getConnection();
                PreparedStatement stm = con.prepareStatement(
                        "insert into reservation (touristId, cottageId, start, end, person, child, status, additionalRequest, invoice, creditCard, note) values (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)");) {
            stm.setInt(1, r.getTouristId());
            stm.setInt(2, r.getCottageId());
            stm.setString(3, r.getStart());
            stm.setString(4, r.getEnd());
            stm.setInt(5, r.getPerson());
            stm.setInt(6, r.getChild());
            stm.setString(7, r.getStatus().name());
            stm.setString(8, r.getAdditionalRequest());
            stm.setDouble(9, r.getInvoice());
            stm.setString(10, r.getCreditCard());
            stm.setString(11, r.getNote());
            return stm.executeUpdate();
        } catch (Exception e) {
            e.printStackTrace();
        }
        return 0;
    }

    @Override
    public List<StatisticBar> getstatisticBar(int id) {
        String sqlString = "SELECT  c.name, MONTH(r.start) - 1 AS month, COUNT(*) AS total " +
                "FROM  cottages c JOIN reservation r ON  c.id = r.cottageId WHERE c.ownerid = ? " +
                "GROUP BY c.name,  c.name, MONTH(r.start) - 1 ORDER BY  c.name, month";
        try (
                Connection con = DB.source().getConnection();
                PreparedStatement stm = con.prepareStatement(sqlString);) {
            stm.setInt(1, id);
            ResultSet rs = stm.executeQuery();
            List<StatisticBar> allStatistic = new ArrayList<>();
            while (rs.next()) {
                allStatistic.add(new StatisticBar(
                        rs.getString("name"),
                        rs.getInt("month"),
                        rs.getInt("total")));
            }
            return allStatistic;
        } catch (Exception e) {
            e.printStackTrace();
        }
        return null;
    }

    @Override
    public List<StatisticPie> getstatisticPie(int id) {
        String sqlString = "SELECT c.name, CASE WHEN DAYOFWEEK(r.start) IN (1, 7) THEN 'Weekend' ELSE 'Work days' END AS dayOfWeek, COUNT(*) AS total "
                +
                "FROM cottages c JOIN reservation r ON  c.id = r.cottageId WHERE c.ownerid = ? GROUP BY c.name,  dayOfWeek ORDER BY c.name,  dayOfWeek";
        try (
                Connection con = DB.source().getConnection();
                PreparedStatement stm = con.prepareStatement(sqlString);) {
            stm.setInt(1, id);
            ResultSet rs = stm.executeQuery();
            List<StatisticPie> allStatistic = new ArrayList<>();
            while (rs.next()) {
                allStatistic.add(new StatisticPie(
                        rs.getString("name"),
                        rs.getString("dayOfWeek"),
                        rs.getInt("total")));
            }
            return allStatistic;
        } catch (Exception e) {
            e.printStackTrace();
        }
        return null;
    }

    @Override
    public List<TouristActiveReservation> getTouristActiveReservation(int id) {
        String sqlString = "SELECT r.id, r.start, r.end, c.name, c.place, r.status, r.note, DATE_ADD(NOW(), INTERVAL 24 HOUR) < r.start AS reject  "
                +
                "FROM reservation r LEFT JOIN cottages c ON r.cottageId = c.id " +
                "WHERE r.touristId = ? AND r.start > NOW() ORDER BY r.start";
        try (
                Connection con = DB.source().getConnection();
                PreparedStatement stm = con.prepareStatement(sqlString);) {
            stm.setInt(1, id);
            ResultSet rs = stm.executeQuery();
            List<TouristActiveReservation> allActiveReservation = new ArrayList<>();
            while (rs.next()) {
                allActiveReservation.add(new TouristActiveReservation(
                        rs.getInt("id"),
                        rs.getString("start"),
                        rs.getString("end"),
                        rs.getString("name"),
                        rs.getString("place"),
                        ReservationStatus.valueOf(rs.getString("status")),
                        rs.getString("note"),
                        rs.getBoolean("reject")));
            }
            return allActiveReservation;
        } catch (Exception e) {
            e.printStackTrace();
        }
        return null;
    }

    @Override
    public List<TouristPassiveReservation> getTouristPassiveReservation(int id) {
        String sqlString = "SELECT r.id, r.start, c.name, t.comment, t.rating, r.status " +
                "FROM reservation r LEFT JOIN cottages c ON r.cottageId = c.id LEFT JOIN comments t ON r.id = t.reservationid "
                +
                "WHERE r.touristId = ? AND r.start < NOW() ORDER BY r.start DESC";
        try (
                Connection con = DB.source().getConnection();
                PreparedStatement stm = con.prepareStatement(sqlString);) {
            stm.setInt(1, id);
            ResultSet rs = stm.executeQuery();
            List<TouristPassiveReservation> allPassiveReservation = new ArrayList<>();
            while (rs.next()) {
                allPassiveReservation.add(new TouristPassiveReservation(
                        rs.getInt("id"),
                        rs.getString("start"),
                        rs.getString("name"),
                        rs.getString("comment"),
                        rs.getInt("rating"),
                        ReservationStatus.valueOf(rs.getString("status"))));
            }
            return allPassiveReservation;
        } catch (Exception e) {
            e.printStackTrace();
        }
        return null;
    }

    @Override
    public int reject(int id) {
        String sqlString = "DELETE FROM reservation WHERE id = ?";
        try (
                Connection con = DB.source().getConnection();
                PreparedStatement stm = con.prepareStatement(sqlString);) {
            stm.setInt(1, id);
            return stm.executeUpdate();

        } catch (Exception e) {
            e.printStackTrace();
        }
        return 0;
    }

    @Override
    public int addComment(Comments c) {
        try (
                Connection con = DB.source().getConnection();
                PreparedStatement stm = con
                        .prepareStatement("insert into comments (reservationid,comment,rating) values (?,?,?)");) {
            stm.setInt(1, c.getReservationid());
            stm.setString(2, c.getComment());
            stm.setInt(3, c.getRating());
            return stm.executeUpdate();
        } catch (Exception e) {
            e.printStackTrace();
        }
        return 0;
    }

    @Override
    public List<OwnerReservation> getOwnerReservation(int id) {
        // String sqlString = "SELECT r.id, c.name, c.place, r.start, r.end,
        // CONCAT(u.firstName, ' ', u.lastName) AS tourist, r.person, r.child,
        // r.additionalRequest, r.status " +
        // "FROM cottages c LEFT JOIN reservation r ON c.id = r.cottageId JOIN users u
        // ON r.touristId = u.id " +
        // "WHERE c.ownerId = ? AND r.status != 'REJECT' AND start > Now() ORDER BY
        // r.start";
        String sqlString = "SELECT r.id, c.name, c.place, r.start, r.end, CONCAT(u.firstName, ' ', u.lastName) AS tourist, r.person, r.child, r.additionalRequest, r.status "
                +
                "FROM cottages c LEFT JOIN reservation r ON c.id = r.cottageId JOIN users u ON r.touristId = u.id " +
                "WHERE c.ownerId = ? AND r.status != 'REJECT' ORDER BY r.start";

        try (
                Connection con = DB.source().getConnection();
                PreparedStatement stm = con.prepareStatement(sqlString);) {
            stm.setInt(1, id);
            ResultSet rs = stm.executeQuery();
            List<OwnerReservation> allReservation = new ArrayList<>();
            while (rs.next()) {
                allReservation.add(new OwnerReservation(
                        rs.getInt("id"),
                        rs.getString("name"),
                        rs.getString("place"),
                        rs.getString("start"),
                        rs.getString("end"),
                        rs.getString("tourist"),
                        rs.getInt("person"),
                        rs.getInt("child"),
                        rs.getString("additionalRequest"),
                        ReservationStatus.valueOf(rs.getString("status"))));
            }

            return allReservation;
        } catch (Exception e) {
            e.printStackTrace();
        }
        return null;
    }

    @Override
    public int updateReservation(Reservation r) {
        try (
                Connection con = DB.source().getConnection();
                PreparedStatement stm = con
                        .prepareStatement("update reservation set status = ?, note = ? where id = ?");) {
            stm.setString(1, r.getStatus().name());
            stm.setString(2, r.getNote());
            stm.setInt(3, r.getId());
            return stm.executeUpdate();
        } catch (Exception e) {
            e.printStackTrace();
        }
        return 0;
    }

}
