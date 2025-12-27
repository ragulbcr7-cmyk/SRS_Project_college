import { useContext } from "react";
import { AppContext } from "../../context/AppContext";

function PaymentHistory() {
  const { payments, bookings, setPayments, setBookings } = useContext(AppContext);
  const total = payments.reduce((s, p) => s + (p.amount || 0), 0);

  const unpaid = (bookings || []).filter((b) => b.status !== "paid");

  const payBooking = (bookingId) => {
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
    alert(`Just paid ₹${booking.amount}`);
  };

  return (
    <div>
      <h2>Payment History</h2>
      <p className="lead">Total received: ₹{total}</p>

      <h3>Unpaid Bookings</h3>
      {unpaid.length === 0 && <p className="muted">No unpaid bookings</p>}
      <div style={{display:'grid',gap:10}}>
        {unpaid.map((b) => (
          <div key={b.id} className="card">
            <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
              <div>
                <div style={{fontWeight:700}}>{b.memberName}</div>
                <div style={{color:'#6b7280',fontSize:13}}>{b.date} {b.time} · {b.hours} hour(s)</div>
                <div style={{color:'#6b7280',fontSize:13}}>Amount: ₹{b.amount}</div>
              </div>
              <div style={{display:'flex',gap:8,alignItems:'center'}}>
                <button className="btn btn-primary" onClick={() => payBooking(b.id)}>Pay</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <h3 style={{marginTop:18}}>Payments</h3>
      {payments.length === 0 && <p className="muted">No payments yet</p>}
      <div style={{display:'grid',gap:10}}>
        {payments.map((p) => (
          <div key={p.id} className="card">
            <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
              <div>
                <div style={{fontWeight:700}}>₹{p.amount}</div>
                <div style={{fontSize:12,color:'#6b7280'}}>Member: {p.memberName || p.memberId}</div>
                <div style={{fontSize:12,color:'#6b7280'}}>Booking: {p.bookingId}</div>
              </div>
              <div style={{fontSize:12,color:'#6b7280'}}>{new Date(p.date).toLocaleString()}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default PaymentHistory;
