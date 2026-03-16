import { useEffect, useState } from "react";
import { getFees } from "../../services/feeService";

export default function FeeStatus() {
  const [fees, setFees] = useState([]);

  useEffect(() => {
    (async () => {
      const { data } = await getFees();
      setFees(data);
    })();
  }, []);

  return (
    <div>
      <h3>Fee Status</h3>
      <ul>
        {fees.map(f => (
          <li key={f._id}>
            {f.student.name} - {f.month}: {f.status}
          </li>
        ))}
      </ul>
    </div>
  );
}