import React from 'react';
import './App.css'

import Header from './components/Header';
import Navbar from './components/Navbar';
import Profile from './components/Profile';

console.log('Header component:', Header);
console.log('Navbar component:', Navbar);
console.log('Profile component:', Profile);

const App = () => {
  return (
    <div className='app-wrapper'>
      <Header />
      <Navbar />
      <Profile />
    </div>
  );
}

export default App;
