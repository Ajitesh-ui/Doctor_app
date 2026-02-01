import { Redirect } from "expo-router";

export default function Index() {
  // later this can be based on auth + role
  // const userRole = "user"; // "admin" | "doctor" | "user"

  // if (userRole === "admin" || userRole === "doctor") {
  //   return <Redirect href="/(admin)/dashboard" />;
  // }

  // return <Redirect href="/(user)" />;
  return <Redirect href = "/login"/>
}
