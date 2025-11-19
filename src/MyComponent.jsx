import { useEffect, useState } from 'react';

function MyComponent() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    // This code runs after every render
    console.log('Count:', count);

    // Optional cleanup function
    return () => {
      console.log('Cleaning up...');
    };
  }, [count]); // Runs only when 'count' changes

  return <button onClick={() => setCount(count + 1)}>Increment</button>;
}
