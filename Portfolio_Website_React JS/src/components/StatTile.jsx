import React from 'react';
import Icon from './Icon';

function StatTile({ icon, label, value, hint }) {
    return (
        <div className="stat-tile">
            <Icon name={icon} />
            <div className="stat-tile-value">{value}</div>
            <div className="stat-tile-label">{label}</div>
            {hint && <div className="stat-tile-hint">{hint}</div>}
        </div>
    );
}

export default StatTile;
