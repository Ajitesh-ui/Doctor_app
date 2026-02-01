import axios from "axios";
import { createContext, useContext, useState } from "react";
import { Alert } from "react-native";
import { BACKEND_URL } from "../utils/constants";
import { AuthContext } from "./AuthContext";

export const DoctorContext = createContext();

const DoctorContextProvider = ({ children }) => {
  const { token } = useContext(AuthContext);

  const [appointments, setAppointments] = useState([]);
  const [profileData, setProfileData] = useState(null);
  const [dashData, setDashData] = useState({
    earnings: 0,
    appointments: 0,
    patients: 0,
    latestAppointments: [],
  });

  const authHeader = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };

  const getAllAppointments = async () => {
    try {
      const { data } = await axios.get(
        `${BACKEND_URL}/api/doctor/appointments`,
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

  const completeAppointment = async (appointmentId) => {
    try {
      const { data } = await axios.post(
        `${BACKEND_URL}/api/doctor/complete-appointment`,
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

  const cancelAppointment = async (appointmentId) => {
    try {
      const { data } = await axios.post(
        `${BACKEND_URL}/api/doctor/cancel-appointment`,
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
        `${BACKEND_URL}/api/doctor/dashboard`,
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

  const getProfileData = async () => {
    try {
      const { data } = await axios.get(
        `${BACKEND_URL}/api/doctor/profile`,
        authHeader
      );

      if (data.success) {
        setProfileData(data.profileData);
      } else {
        Alert.alert("Error", data.message);
      }
    } catch (error) {
      Alert.alert("Error", error.message);
    }
  };

  return (
    <DoctorContext.Provider
      value={{
        appointments,
        dashData,
        profileData,
        getAllAppointments,
        completeAppointment,
        cancelAppointment,
        getDashData,
        getProfileData,
      }}
    >
      {children}
    </DoctorContext.Provider>
  );
};

export default DoctorContextProvider;
