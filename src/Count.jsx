import { useState } from 'react';

function Count() {
  const [count, setCount] = useState(0);

  return (
    <div className="card">
      <div>Counting</div>
      <div>{count}</div>
      <button onClick={() => setCount(count + 1)}>Add Count</button>
    </div>
  );
}

export default Count;