import React from 'react';
import '../styles.css';

export default function Header(){
    return (
    <div className='header'>
        <img className='logo' src='logo.png' alt='movidex'/>
        <h2 className='app-subtitle'>Your Movie Database</h2>

    </div>
        
    )
}