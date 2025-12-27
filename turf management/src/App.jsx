import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import Dashboard from "./pages/Dashboard";
import NavBar from "./components/NavBar";
import MemberList from "./components/members/MemberList";
import BookingDashboard from "./components/bookings/BookingDashboard";
import PaymentHistory from "./components/payments/PaymentHistory";

function App() {
  return (
    <Router>
      <div className="site-frame">
        <NavBar />
        <main className="container app-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/members" element={<MemberList />} />
            <Route path="/bookings" element={<BookingDashboard />} />
            <Route path="/payments" element={<PaymentHistory />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
