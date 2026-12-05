
import React, { useState } from 'react';

function App() {
  const [show, setShow] = useState(false);

  return (
    <div>
      <h1>useState Example</h1>

      <button onClick={() => setShow(!show)}>
        {show ? "Hide Text" : "Show Text"}
      </button>

      {show && <h2>Hello! Welcome to React.</h2>}
    </div>
  );
}

export default App;
