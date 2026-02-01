import axios from "axios";
import * as SecureStore from "expo-secure-store";
import { useContext, useState } from "react";
import { Alert, Text, TextInput, TouchableOpacity, View } from "react-native";

import { AdminContext } from "../context/AdminContext";
import { DoctorContext } from "../context/DoctorContext";
import adminStyles from "../styles/adminStyles";
import userStyles from "../styles/userStyles";

export default function Login() {
  const [state, setState] = useState("Admin"); // Admin | Doctor
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const { setAToken, backendUrl } = useContext(AdminContext);
  const { setdToken } = useContext(DoctorContext);

  const styles = state === "Admin" ? adminStyles : userStyles;

  const onLogin = async () => {
    try {
      const url =
        state === "Admin"
          ? `${backendUrl}/api/admin/login`
          : `${backendUrl}/api/doctor/login`;

      const { data } = await axios.post(url, { email, password });

      if (data.success) {
        const key = state === "Admin" ? "aToken" : "dToken";
        await SecureStore.setItemAsync(key, data.token);

        state === "Admin"
          ? setAToken(data.token)
          : setdToken(data.token);
      } else {
        Alert.alert("Login Failed", "Invalid Email or Password");
      }
    } catch (err) {
      Alert.alert("Error", "Something went wrong");
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.heading}>
          {state} Login
        </Text>

        <Text style={styles.label}>Email</Text>
        <TextInput
          value={email}
          onChangeText={setEmail}
          placeholder="Enter email"
          style={styles.input}
          autoCapitalize="none"
        />

        <Text style={styles.label}>Password</Text>
        <TextInput
          value={password}
          onChangeText={setPassword}
          placeholder="Enter password"
          style={styles.input}
          secureTextEntry
        />

        <TouchableOpacity style={styles.button} onPress={onLogin}>
          <Text style={styles.buttonText}>Login</Text>
        </TouchableOpacity>

        <Text style={styles.switchText}>
          {state === "Admin" ? "Doctor Login? " : "Admin Login? "}
          <Text
            style={styles.switchLink}
            onPress={() =>
              setState(state === "Admin" ? "Doctor" : "Admin")
            }
          >
            Click here
          </Text>
        </Text>
      </View>
    </View>
  );
}
