import { useState } from "react";

export default function SmartAllocation() {
  const [people, setPeople] = useState(100);
  const [urgency, setUrgency] = useState("Low");
  const [stock, setStock] = useState(500);
  const [result, setResult] = useState(null);

  function calculate(e) {
    e.preventDefault();

    const factor = urgency === "High" ? 1.5 :
      urgency === "Medium" ? 1.2 : 1;

    const required = Math.ceil(Number(people) * factor);
    const allocated = Math.min(required, Number(stock));

    setResult({
      required,
      allocated,
      shortage: required - allocated
    });
  }

  return (
    <div className="panel" style={{ marginTop: 25 }}>
      <h2>❄ Smart Blanket Allocation</h2>
      <p>Calculate blanket requirements for shelters.</p>

      <form onSubmit={calculate}>
        <p>Number of people</p>
        <input type="number" min="1" value={people}
          onChange={e => setPeople(e.target.value)} />

        <p>Urgency</p>
        <select value={urgency} onChange={e => setUrgency(e.target.value)}>
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>

        <p>Available stock</p>
        <input type="number" min="0" value={stock}
          onChange={e => setStock(e.target.value)} />

        <br /><br />
        <button className="primary-btn" type="submit">
          Calculate Allocation
        </button>
      </form>

      {result && (
        <div style={{ marginTop: 20 }}>
          <h3>Allocation Result</h3>
          <p>Required: {result.required}</p>
          <p>Allocated: {result.allocated}</p>
          <p>Shortage: {result.shortage}</p>
        </div>
      )}
    </div>
  );
}