import 'aframe';

export default function ARScene({ boxColor }) {
  return (
    <div style={{ height: '80vh', width: '100%' }}>
      <a-scene 
        xr-mode="ar" 
        renderer="colorManagement: true" 
        embedded 
        style={{ width: '100%', height: '100%' }}
      >
        <a-box 
          id="box" 
          position="0 0.5 -1" 
          color={boxColor} 
          scale="0.3 0.3 0.3"
        ></a-box>
        <a-entity camera look-controls></a-entity>
      </a-scene>
    </div>
  );
}