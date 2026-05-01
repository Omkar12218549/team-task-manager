import { useEffect, useRef, useState } from 'react';
import './CometCursor.css';

const CometCursor = () => {
  const cursorRef = useRef(null);
  const trailRef = useRef(null);
  
  useEffect(() => {
    // Only enable on non-touch devices
    if ('ontouchstart' in window || navigator.maxTouchPoints > 0) {
      return;
    }
    
    const cursor = cursorRef.current;
    const trailContainer = trailRef.current;
    
    if (!cursor || !trailContainer) return;
    
    // Create trail elements
    const trailLength = 10;
    const trailElements = [];
    
    for (let i = 0; i < trailLength; i++) {
      const dot = document.createElement('div');
      dot.className = 'cursor-trail-dot';
      trailContainer.appendChild(dot);
      trailElements.push({
        element: dot,
        x: 0,
        y: 0
      });
    }
    
    // Delayed update for trail
    const updateTrail = (x, y, index) => {
      setTimeout(() => {
        const dot = trailElements[index];
        dot.x = x;
        dot.y = y;
 dot.element.style.left = `${x}px`;
        dot.element.style.top = `${y}px`;
      }, index * 8);
    };
    
    let lastX = 0;
    let lastY = 0;
    
    const handleMouseMove = (e) => {
      const newX = e.clientX;
      const newY = e.clientY;
      
      // Update main cursor immediately
      cursor.style.left = `${newX}px`;
      cursor.style.top = `${newY}px`;
      cursor.style.opacity = '1';
      trailContainer.style.opacity = '1';
      
      // Update trail with delay
      trailElements.forEach((dot, index) => {
        updateTrail(newX, newY, index);
      });
      
      lastX = newX;
      lastY = newY;
    };
    
    const handleMouseLeave = () => {
      cursor.style.opacity = '0';
      trailContainer.style.opacity = '0';
    };
    
    const handleMouseEnter = (e) => {
      cursor.style.left = `${e.clientX}px`;
      cursor.style.top = `${e.clientY}px`;
      cursor.style.opacity = '1';
      trailContainer.style.opacity = '1';
    };
    
    // Track mouse on document
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);
    
    // Initial position off-screen until mouse moves
    cursor.style.left = '-100px';
    cursor.style.top = '-100px';
    trailElements.forEach(dot => {
      dot.element.style.left = '-100px';
      dot.element.style.top = '-100px';
    });
    
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      
      trailElements.forEach(dot => {
        dot.element.remove();
      });
    };
  }, []);
  
  return (
    <>
      <div ref={cursorRef} className="comet-cursor"></div>
      <div ref={trailRef} className="cursor-trail"></div>
    </>
  );
};

export default CometCursor;
