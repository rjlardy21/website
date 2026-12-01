import React from 'react';
import { NavLink } from 'react-router-dom';
import Icon from './Icon';

function Navitem({ item, tolink, icon, exact }) {
    return (
        <li>
            <NavLink to={tolink} exact={exact} activeClassName="active">
                <Icon name={icon} />
                <span>{item}</span>
            </NavLink>
        </li>
    );
}

export default Navitem;
