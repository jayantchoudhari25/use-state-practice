import React, { useState } from 'react';

function App() {
  return (
    <div>
      React <b style={{ color: '#ac720d', fontStyle: 'italic' }}>useState</b> Practice

      <HideApp />
      <ShowApp />
      <ToggleApp />
    </div>
  );
}

// 1️⃣ HIDE APP — sets visible to false permanently
function HideApp() {
  const [visible, setVisible] = useState(true);

  function hide() {
    setVisible(false);
  }

  return (
    <div style={{ border: "1px solid #78d0d4", margin: "10px", padding: "10px" }}>
      <h3>1️⃣ Hide Example</h3>
      {visible && <p>EPCPROMAN</p>}
      <button onClick={hide}>Hide</button>
    </div>
  );
}

// 2️⃣ SHOW APP — sets visible to true permanently
function ShowApp() {
  const [visible, setVisible] = useState(false);

  function show() {
    setVisible(true);
  }

  return (
    <div style={{ border: "1px solid #78d0d4", margin: "10px", padding: "10px" }}>
      <h3>2️⃣ Show Example</h3>
      {visible && <p>EPCPROMAN</p>}
      <button onClick={show}>Show</button>
    </div>
  );
}

// 3️⃣ TOGGLE APP — flips between true/false
function ToggleApp() {
  const [visible, setVisible] = useState(true);

  function toggle() {
    setVisible(!visible);
  }

  return (
    <div style={{ border: "1px solid #78d0d4", margin: "10px", padding: "10px" }}>
      <h3>3️⃣ Toggle Example</h3>
      {visible && <p>EPCPROMAN</p>}
      <button onClick={toggle}>{visible ? "Hide" : "Show"}</button>
    </div>
  );
}

export default App;
