
import React, { useState, useEffect } from 'react';

import Useeffect from './Useeffect';
import Navbae from './Navbae';

function App() {

  const [name, setname] = useState(0);
  const [count, setcount] = useState(0);

  useEffect(() => {
    alert('Navbar name are changed');
    setname(name + 1);
  }, [count]);

  return (
    <>
      <div>App</div>

      {/* <Navbae name={name} /> */}

      <button onClick={() => setcount(count + 1)}>
        Change Count
      </button>

      <Useeffect />
    </>
  );
}

export default App;
