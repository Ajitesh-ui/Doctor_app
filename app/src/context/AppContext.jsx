import { createContext } from "react";

export const AppContext = createContext();

const AppContextProvider = ({ children }) => {
  const calculateAge = (dob) => {
    const today = new Date();
    const birthDate = new Date(dob);
    return today.getFullYear() - birthDate.getFullYear();
  };

  const months = [
    "",
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  const slotDateFormat = (slotDate) => {
    const dateArray = slotDate.split("_");
    return `${dateArray[0]} ${months[Number(dateArray[1])]} ${dateArray[2]}`;
  };

  return (
    <AppContext.Provider
      value={{
        calculateAge,
        slotDateFormat,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export default AppContextProvider;
