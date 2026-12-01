import React from 'react';

/**
 * Keeps the `Reveal` API used across the pages, but renders its children at
 * once. Cards and rows that fade in as they scroll into view make pages feel
 * slow on every visit, so only the homepage hero animates (once, on load).
 * The `is-visible` class stays because the card hover styles key off it.
 */
function Reveal({ as: Tag = 'div', delay, className = '', children, ...rest }) {
    return (
        <Tag className={`is-visible ${className}`.trim()} {...rest}>
            {children}
        </Tag>
    );
}

export default Reveal;
