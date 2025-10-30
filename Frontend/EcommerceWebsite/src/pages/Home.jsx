import React from 'react';
import banner from '../assets/images/imagecooki.jpeg'; // relative path from pages/Home.jsx

function Home() {
  return (
    <div>
      <h1>Welcome to Ecommerce Website</h1>
      <img src={banner} alt="Ecommerce banner" style={{ width: '80%', height: 'auto' }} />
    </div>
  );
}

export default Home;