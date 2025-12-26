import React from 'react';
import { NavLink } from 'react-router-dom';
export const Header = () => {
  return (
    <header>
      <div>
        <ul>
          <li>
            <NavLink to="/">Rajesh Tanstack</NavLink>
          </li>
          <li>
            <NavLink to="/fold">FetchOld</NavLink>
          </li>
          <li>
            <NavLink to="/fnew">FetchNew</NavLink>
          </li>
        </ul>
      </div>
    </header>
  );
};
