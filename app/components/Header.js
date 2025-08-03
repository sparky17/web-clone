// Header.jsx (No changes needed from the previous version for this fix)
'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import './Header.css';

export default function Header() {
  const [isNavOpen, setIsNavOpen] = useState(false); 

useEffect(() => {
  if (isNavOpen) {
    document.body.classList.add('nav-open-scroll-lock');
  } else {
    document.body.classList.remove('nav-open-scroll-lock');
  }
}, [isNavOpen]);


  const toggleNav = () => {
    setIsNavOpen(!isNavOpen);
  };
  const setFalse=()=>{
    setIsNavOpen(false)
  }

  return (
    <div className="header">
    {/* Left - Logo */}
    <div className="logo-left">
      <div className="logo-icon">
        <img
          src="https://static.wixstatic.com/media/7d5992_d4852575a5c94b52abd9d45dbd7df522~mv2.png/v1/fill/w_144,h_130,al_c,lg_1,q_85,enc_avif,quality_auto/7d5992_d4852575a5c94b52abd9d45dbd7df522~mv2.png"
          alt="Logo"
        />
      </div>
    </div>
  
    {/* Center - Text */}
    <div className="logo-text-group">
      <h1 className="skylink-aero-main-text">Skylink Aero</h1>
    </div>
  
    {/* Right - Hamburger */}
    <button
      className={`hamburger-icon ${isNavOpen ? 'hidden-on-open' : ''}`}
      onClick={toggleNav}
      aria-label="Toggle navigation"
    >
      <span></span>
      <span></span>
      <span></span>
    </button>
  
    {/* Nav Overlay */}
    <nav className={isNavOpen ? 'nav-open' : ''}>
      <button className="close-button" onClick={toggleNav}>&times;</button>
      <Link onClick={setFalse} href="/">Home</Link>
      <Link onClick={setFalse} href="/about">About</Link>
      <Link onClick={setFalse} href="/product">Product</Link>
      <Link onClick={setFalse} href="/accesories">Accessories</Link>
      <Link onClick={setFalse} href="/contact">Contact Us</Link> 
      <Link onClick={setFalse} href="/careers">Careers</Link>
    </nav>
  </div>
  

  );
}