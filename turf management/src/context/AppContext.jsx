import { createContext, useState } from "react";

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [members, setMembers] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [plans, setPlans] = useState([]);
  const [payments, setPayments] = useState([]);

  return (
    <AppContext.Provider value={{ members, setMembers, bookings, setBookings, plans, setPlans, payments, setPayments }}>
      {children}
    </AppContext.Provider>
  );
};
