import React from 'react'

const Logo = ({w, h}) => {
  return (
  <svg width="260" height="90" viewBox="0 0 260 90" xmlns="http://www.w3.org/2000/svg" fill="none">

  
  <g stroke="currentColor" strokeWidth="6" strokeLinecap="round">
    <line x1="20" y1="20" x2="20" y2="70"/>
    <line x1="20" y1="20" x2="60" y2="20"/>
    <line x1="20" y1="45" x2="50" y2="45"/>
    <line x1="20" y1="70" x2="60" y2="70"/>
  </g>


  <line x1="85" y1="15" x2="85" y2="75" stroke="currentColor" strokeWidth="2" opacity="0.4"/>

  
  <text
    x="170"
    y="45"
    textAnchor="middle"
    fontFamily="Inter, Arial, sans-serif"
    fontSize="36"
    fontWeight="800"
    letterSpacing="4"
    fill="currentColor">
    EPIC
  </text>

  <text
    x="170"
    y="68"
    textAnchor="middle"
    fontFamily="Inter, Arial, sans-serif"
    fontSize="14"
    fontWeight="600"
    letterSpacing="6"
    fill="currentColor"
    opacity="0.7">
    STORE
  </text>

</svg>


  )
}

export default Logo