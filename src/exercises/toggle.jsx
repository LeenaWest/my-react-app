import React, { useState } from "react";

const ToggleButton = () => {
    // declare state with useState
    // toggle between "ON" and "OFF"
  const [isOn, setIsOn] = useState(false);
  
  // Toggle function
  const handleClick = () => setIsOn(!isOn);

  return (
    <button onClick={handleClick}>
      {isOn ? "ON" : "OFF"}
    </button>
  );
};

export default ToggleButton;