import { useContext } from "react";
import { AppContext } from "../../context/AppContext";

function MemberList() {
  const { members, bookings } = useContext(AppContext);

  return (
    <div>
      <h2>Members</h2>
      <div style={{display:'grid',gap:10}}>
        {members.map((m) => {
          const myBookings = bookings.filter((b) => b.memberId === m.id);
          return (
            <div key={m.id} className="card">
              <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
                <div>
                  <div style={{fontWeight:700}}>{m.name}</div>
                  <div style={{fontSize:13,color:'#6b7280'}}>Status: {m.status}</div>
                </div>
                <div style={{fontSize:13,color:'#6b7280'}}>{myBookings.length} bookings</div>
              </div>

              <div style={{marginTop:8}}>
                {myBookings.length === 0 && <div className="muted">No bookings</div>}
                {myBookings.map((b) => (
                  <div key={b.id} style={{display:'flex',justifyContent:'space-between',padding:'6px 0',borderTop:'1px solid #f1f5f9'}}>
                    <div>
                      <div style={{fontWeight:600}}>{b.date} {b.time}</div>
                      <div style={{fontSize:12,color:'#6b7280'}}>Status: {b.status}</div>
                    </div>
                    <div style={{fontWeight:700}}>₹{b.amount}</div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default MemberList;
