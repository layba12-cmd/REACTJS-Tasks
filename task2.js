import React, { useState, useEffect } from 'react';

function App() {

  const [name, setName] = useState('');
  const [greeting, setGreeting] = useState('');
  const [time, setTime] = useState(new Date());

  // Runs only once when the component loads
  useEffect(() => {
    console.log("Component Loaded!");

    // Update time every second
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    // Cleanup function
    return () => {
      clearInterval(timer);
      console.log("Timer Stopped!");
    };
  }, []);

  // Runs whenever name changes
  useEffect(() => {
    if (name === '') {
      setGreeting('Welcome to Student Dashboard!');
    } else {
      setGreeting('Hello, ' + name + '!');
    }
  }, [name]);

  // Handle input change
  const handleChange = (e) => {
    setName(e.target.value);
  };

  // Clear input
  const handleClear = () => {
    setName('');
  };

  return (
    <div style={{
      textAlign: 'center',
      marginTop: '50px',
      fontFamily: 'Arial'
    }}>

      <h1>Student Dashboard</h1>

      <h2>{greeting}</h2>

      <input
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={handleChange}
        style={{ padding: '10px' }}
      />

      <button
        onClick={handleClear}
        style={{ padding: '10px', marginLeft: '10px' }}
      >
        Clear
      </button>

      <hr />

      <h2>Live Clock</h2>

      <h3>{time.toLocaleTimeString()}</h3>

      <p>Current Date: {time.toLocaleDateString()}</p>

    </div>
  );
}

export default App;