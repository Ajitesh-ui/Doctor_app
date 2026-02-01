import axios from "axios";
import { createContext, useContext, useState } from "react";
import { Alert } from "react-native";
import { AuthContext } from "./AuthContext";
import { BACKEND_URL } from "../utils/constants";

export const AdminContext = createContext();

const AdminContextProvider = ({ children }) => {
  const { token } = useContext(AuthContext); // 🔥 token from AuthContext

  const [doctors, setDoctors] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [dashData, setDashData] = useState(null);

  const authHeader = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };

  const getAllDoctors = async () => {
    try {
      const { data } = await axios.get(
        `${BACKEND_URL}/api/admin/all-doctors`,
        authHeader
      );

      if (data.success) {
        setDoctors(data.doctors);
      } else {
        Alert.alert("Error", data.message);
      }
    } catch (error) {
      Alert.alert("Error", error.message);
    }
  };

  const changeAvailability = async (docId) => {
    try {
      const { data } = await axios.post(
        `${BACKEND_URL}/api/admin/change-availability`,
        { docId },
        authHeader
      );

      if (data.success) {
        Alert.alert("Success", data.message);
        getAllDoctors();
      } else {
        Alert.alert("Error", data.message);
      }
    } catch (error) {
      Alert.alert("Error", error.message);
    }
  };

  const getAllAppointments = async () => {
    try {
      const { data } = await axios.get(
        `${BACKEND_URL}/api/admin/appointments`,
        authHeader
      );

      if (data.success) {
        setAppointments(data.appointments);
      } else {
        Alert.alert("Error", data.message);
      }
    } catch (error) {
      Alert.alert("Error", error.message);
    }
  };

  const cancelAppointment = async (appointmentId) => {
    try {
      const { data } = await axios.post(
        `${BACKEND_URL}/api/admin/cancel-appointment`,
        { appointmentId },
        authHeader
      );

      if (data.success) {
        Alert.alert("Success", data.message);
        getAllAppointments();
      } else {
        Alert.alert("Error", data.message);
      }
    } catch (error) {
      Alert.alert("Error", error.message);
    }
  };

  const getDashData = async () => {
    try {
      const { data } = await axios.get(
        `${BACKEND_URL}/api/admin/dashboard`,
        authHeader
      );

      if (data.success) {
        setDashData(data.dashData);
      } else {
        Alert.alert("Error", data.message);
      }
    } catch (error) {
      Alert.alert("Error", error.message);
    }
  };

  return (
    <AdminContext.Provider
      value={{
        doctors,
        appointments,
        dashData,
        getAllDoctors,
        changeAvailability,
        getAllAppointments,
        cancelAppointment,
        getDashData,
      }}
    >
      {children}
    </AdminContext.Provider>
  );
};

export default AdminContextProvider;
