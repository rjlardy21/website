import React from 'react';
import Icon from './Icon';

function Social() {
    return (
        <div className="social">
            <a href="https://github.com/rjlardy21" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <Icon name="fab fa-github" />
            </a>
            <a href="https://linkedin.com/in/reecelardy/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <Icon name="fab fa-linkedin-in" />
            </a>
            <a href="https://instagram.com/rlardy" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <Icon name="fab fa-instagram" />
            </a>
            <a href="mailto:ReeceLardyWork@gmail.com" aria-label="Email">
                <Icon name="fas fa-envelope" />
            </a>
        </div>
    );
}

export default Social;
