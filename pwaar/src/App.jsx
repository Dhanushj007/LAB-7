import { useState } from 'react';
import ARScene from './ARScene'; // This connects your two files!

export default function App() {
  const [clr, setClr] = useState('#4CC3D9');

  const toggle = () => {
    setClr(c => (c === '#4CC3D9' ? '#EF2D5E' : '#4CC3D9'));
  };

  return (
    <div style={{ textAlign: 'center', padding: '20px' }}>
      <h1>AR Color Toggle</h1>
      
      <button 
        onClick={toggle} 
        style={{ 
          padding: '10px 20px', 
          fontSize: '16px', 
          marginBottom: '20px',
          cursor: 'pointer',
          borderRadius: '5px',
          backgroundColor: clr,
          color: 'white',
          border: 'none'
        }}
      >
        Toggle Color
      </button>

      {/* This sends the 'clr' state into your ARScene.jsx file */}
      <ARScene boxColor={clr} />
    </div>
  );
}