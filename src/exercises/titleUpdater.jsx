import React, { useState, useEffect } from "react";

const TitleUpdater = () => {
  // useState + useEffect to update document.titl
  const [count, setCount] = useState(0);

  // Increment counter every second
  useEffect(() => {
    const interval = setInterval(() => {
      setCount(prevCount => prevCount + 1);
    }, 1000);

    // Cleanup interval on unmount
    return () => clearInterval(interval);
  }, []);

  // Update document title whenever count changes
  useEffect(() => {
    document.title = `Counter: ${count}`;
  }, [count]);

  return <div>Counter value: {count}</div>;
};

export default TitleUpdater;