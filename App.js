import React from 'react';
import Message from './Message';
import Power from './Power';

function App() {
  return (
    <div>
      <Message text="Hello to my first App!" />
      <Message text="Second message via props" />
      <hr />
      <h2>Power component (x^y)</h2>
      <Power initialX={2} initialY={3} />
    </div>
  );
}

export default App;
