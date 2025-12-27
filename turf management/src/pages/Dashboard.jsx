import { useContext } from "react";
import { AppContext } from "../context/AppContext";

function Dashboard() {
  const { bookings, members, payments } = useContext(AppContext);

  const activeBookings = bookings.length;
  const memberCount = members.length;
  const totalRevenue = payments.reduce((s, p) => s + (p.amount || 0), 0);
  const pending = bookings.filter((b) => b.status !== "paid").length;

  return (
    <div className="page">
      <div className="page-header">
        <h1>Turf Management Dashboard</h1>
        <p className="lead">Overview of bookings, members, and payments</p>
      </div>

      <div className="grid">
        <div className="card stat">
          <h3>Active Bookings</h3>
          <p className="value">{activeBookings}</p>
        </div>
        <div className="card stat">
          <h3>Members</h3>
          <p className="value">{memberCount}</p>
        </div>
        <div className="card stat">
          <h3>Total Revenue</h3>
          <p className="value">₹{totalRevenue}</p>
        </div>
        <div className="card stat">
          <h3>Pending Payments</h3>
          <p className="value">{pending}</p>
        </div>
      </div>

      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:16,marginTop:16}}>
        <div className="card">
          <h3>Recent Bookings</h3>
          {bookings.length === 0 && <p className="muted">No bookings yet</p>}
          <div style={{display:'grid',gap:10,marginTop:8}}>
            {bookings.slice(0,5).map((b) => (
              <div key={b.id} style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
                <div>
                  <div style={{fontWeight:700}}>{b.memberName || '—'}</div>
                  <div style={{fontSize:13,color:'#6b7280'}}>{b.date} {b.time} · ₹{b.amount}</div>
                </div>
                <div style={{fontSize:12,color:'#6b7280'}}>{b.status}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <h3>Recent Payments</h3>
          {payments.length === 0 && <p className="muted">No payments yet</p>}
          <div style={{display:'grid',gap:10,marginTop:8}}>
            {payments.slice(0,5).map((p) => (
              <div key={p.id} style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
                <div>
                  <div style={{fontWeight:700}}>₹{p.amount}</div>
                  <div style={{fontSize:13,color:'#6b7280'}}>{p.memberName || '—'}</div>
                </div>
                <div style={{fontSize:12,color:'#6b7280'}}>{new Date(p.date).toLocaleString()}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
