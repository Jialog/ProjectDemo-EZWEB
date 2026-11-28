import React from 'react'
import  { useEffect, useState } from 'react';
const Big_nav = (props) => {


  return (
    
    <nav className="nav bg-primary border-bottom border-1 px-3" >
      <div className='container d-flex '>
      {props.navItems.map((item, index) => (
        <div
          key={index}
          className={`p-3 text-center ${index === props.activeIndex ? 'active-preview-nav' : 'preview-nav'}`}
          onClick={() => props.setActiveIndex(index)}
          style={{ cursor: 'pointer' }}
        >
          {item}
        </div>
      ))}
      </div>

    </nav>
  );
}

export default Big_nav
