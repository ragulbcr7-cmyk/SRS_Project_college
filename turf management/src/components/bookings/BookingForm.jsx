import { useState, useContext, useEffect } from "react";
import { AppContext } from "../../context/AppContext";

function BookingForm() {
  const RATE_PER_HOUR = 400;
  const { members, setMembers, setBookings, bookings } = useContext(AppContext);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [hours, setHours] = useState(1);
  const [memberName, setMemberName] = useState("");
  const [minDate, setMinDate] = useState("");
  const [minTime, setMinTime] = useState("");

  useEffect(() => {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, "0");
    const dd = String(today.getDate()).padStart(2, "0");
    setMinDate(`${yyyy}-${mm}-${dd}`);

    const hh = String(today.getHours()).padStart(2, "0");
    const min = String(today.getMinutes()).padStart(2, "0");
    setMinTime(`${hh}:${min}`);
  }, []);

  useEffect(() => {
    // when date changes, if selected date is today ensure time isn't earlier than now
    if (!date) return;
    const todayStr = new Date().toISOString().slice(0, 10);
    if (date === todayStr) {
      const now = new Date();
      const hh = String(now.getHours()).padStart(2, "0");
      const mm = String(now.getMinutes()).padStart(2, "0");
      const cur = `${hh}:${mm}`;
      setMinTime(cur);
      if (time && time < cur) setTime("");
    } else {
      setMinTime("");
    }
  }, [date]);

  const findOrCreateMember = (name) => {
    const existing = members.find((m) => m.name.toLowerCase() === name.toLowerCase());
    if (existing) return existing;
    const id = Date.now();
    const member = { id, name, status: "active" };
    setMembers((prev) => [member, ...prev]);
    return member;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const name = (memberName || "").trim();
    if (!name) { alert("Enter member name"); return; }
    if (!date) { alert("Choose a date"); return; }
    if (!time) { alert("Choose a time"); return; }
    if (!hours || hours < 1) { alert("Enter valid hours (minimum 1)"); return; }

    // validate combined date+time is not in the past
    const [y, m, d] = date.split("-").map(Number);
    const [hh, mm] = time.split(":").map(Number);
    const chosen = new Date(y, m - 1, d, hh, mm);
    const now = new Date();
    if (chosen.getTime() <= now.getTime()) {
      alert("Cannot book for past date/time");
      return;
    }

    // check for overlapping bookings
    const chosenStart = chosen.getTime();
    const chosenEnd = chosenStart + hours * 60 * 60 * 1000;
    const conflict = (bookings || []).some((b) => {
      if (!b.date || !b.time) return false;
      const [by, bm, bd] = b.date.split("-").map(Number);
      const [bh, bmin] = b.time.split(":").map(Number);
      const existingStart = new Date(by, bm - 1, bd, bh, bmin).getTime();
      const existingHours = Number(b.hours) || 1;
      const existingEnd = existingStart + existingHours * 60 * 60 * 1000;
      // overlap if start < existingEnd && existingStart < end
      return chosenStart < existingEnd && existingStart < chosenEnd;
    });
    if (conflict) {
      alert("Selected slot overlaps an existing booking — please choose another time.");
      return;
    }

    const chosenMember = findOrCreateMember(name);

    const id = Date.now();
    const calcAmount = hours * RATE_PER_HOUR;
    const newBooking = {
      id,
      date,
      time,
      hours,
      amount: calcAmount,
      status: "unpaid",
      memberId: chosenMember.id,
      memberName: chosenMember.name,
    };

    setBookings((prev) => [newBooking, ...prev]);
    setDate("");
    setTime("");
    setMemberName("");
    setHours(1);
    alert("Booking created for " + chosenMember.name);
  };

  const amount = hours * RATE_PER_HOUR;

  return (
    <form className="card" onSubmit={handleSubmit} style={{display:'grid',gap:8}}>
      <label>
        Member name
        <input value={memberName} onChange={(e) => setMemberName(e.target.value)} placeholder="Full name" />
      </label>

      <label>
        Date
        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} required min={minDate} />
      </label>
      <label>
        Time
        <input type="time" value={time} onChange={(e) => setTime(e.target.value)} required min={minTime || undefined} />
      </label>

      <label>
        Hours
        <input type="number" value={hours} onChange={(e) => setHours(Math.max(1, Number(e.target.value) || 1))} min={1} />
      </label>

      <label>
        Amount (₹{RATE_PER_HOUR} per hour)
        <input type="number" value={amount} readOnly />
      </label>

      <div style={{display:'flex',gap:8,justifyContent:'flex-end'}}>
        <button type="submit" className="btn btn-primary">Book Turf</button>
      </div>
    </form>
  );
}

export default BookingForm;
