import React from 'react';
import '../styles.css';

export default function Footer(){

    const currentyear = new Date().getFullYear();
    return(
        <div>
            <footer className = "footer">
                <p className='footer-text'>&copy; {currentyear} My App. All rights reserved.</p>
                
            </footer>

        </div>
    )
}