import { useContext } from "react";
import BookingForm from "./BookingForm";
import { AppContext } from "../../context/AppContext";

function BookingDashboard() {
  const { bookings, setBookings, payments, setPayments } = useContext(AppContext);

  const markPaid = (bookingId) => {
    const booking = bookings.find((b) => b.id === bookingId);
    if (!booking) return;
    const payment = {
      id: Date.now(),
      bookingId,
      amount: booking.amount,
      date: new Date().toISOString(),
      memberId: booking.memberId,
      memberName: booking.memberName,
    };
    setPayments((p) => [payment, ...p]);
    setBookings((prev) => prev.map((b) => (b.id === bookingId ? { ...b, status: "paid" } : b)));
  };

  const cancelBooking = (bookingId) => {
    if (!confirm("Cancel this booking?")) return;
    setBookings((prev) => prev.filter((b) => b.id !== bookingId));
  };

  return (
    <div>
      <div style={{display:'flex',gap:16}}>
        <div style={{flex:1}}>
          <h2>Turf Bookings</h2>
          <BookingForm />
        </div>
        <div style={{flex:1}}>
          <h3>Upcoming Bookings</h3>
          {bookings.length === 0 && <p className="muted">No bookings yet</p>}
          <div style={{display:'grid',gap:10}}>
            {bookings.map((b) => (
              <div key={b.id} className="card">
                <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
                  <div>
                    <div style={{fontWeight:700}}>{b.date} {b.time}</div>
                    <div style={{color:'#6b7280',fontSize:13}}>Amount: ₹{b.amount} · Status: {b.status}</div>
                  </div>
                  <div style={{display:'flex',gap:8}}>
                    {b.status !== 'paid' && <button onClick={() => markPaid(b.id)} className="btn">Mark Paid</button>}
                    <button onClick={() => cancelBooking(b.id)} className="btn btn-danger">Cancel</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default BookingDashboard;
