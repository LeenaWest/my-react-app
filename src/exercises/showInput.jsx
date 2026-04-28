import React, { useState } from "react";

function NameForm() {
  // State to track input value
  const [name, setName] = useState("");

  // Update state when input changes
  const handleChange = (event) => {
    setName(event.target.value);
  };

  // Show alert on button click
  const handleClick = () => {
    alert(`You entered: ${name}`);
  };

  return (
    <div>
      <input
        type="text"
        value={name}
        onChange={handleChange}
        placeholder="Enter your name"
      />
      <button onClick={handleClick}>Show Name</button>
    </div>
  );
}

export default NameForm;