import React from "react";
import styled from "styled-components";
import avatar from "../../img/avatar.png";
import { menuItems } from "../../utils/menuItems";
import { signout } from "../../utils/Icons";
import { useAuth } from "../../context/AuthContext"; 

function Navigation({ active, setActive }) {
  const { user, logout } = useAuth(); 

  return (
    <NavStyled> 
      {/* USER INFO */}
      <div className="user-con">
        <img src={avatar} alt="avatar" />
        <div className="text">
          <h2>{user?.name || "User"}</h2>
          <p>Your Money</p>
        </div>
      </div>

      {/* MENU ITEMS */}
      <ul className="menu-items">
        {menuItems.map((item) => (
          <li
            key={item.id}
            onClick={() => setActive(item.id)}
            className={active === item.id ? "active" : ""}
          >
            {item.icon}
            <span>{item.title}</span>
          </li>
        ))}
      </ul>

      {/* SIGN OUT BUTTON */}
      <div className="bottom-nav">
        <li onClick={logout} style={{ cursor: "pointer" }}>
          {signout} <span>Sign Out</span>
        </li>
      </div>
    </NavStyled>
  );
}

const NavStyled = styled.nav`
  width: 260px;
  height: 100%;
  padding: 1.5rem 1.2rem;
  background: rgba(252, 246, 249, 0.9);
  border: 2px solid #fff;
  backdrop-filter: blur(6px);
  border-radius: 24px;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;

  /* USER */
  .user-con {
    display: flex;
    align-items: center;
    gap: 0.8rem;

    img {
      width: 56px;
      height: 56px;
      border-radius: 50%;
      border: 2px solid #fff;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
    }

    h2 {
      font-size: 1.1rem;
      color: #222260;
    }

    p {
      font-size: 0.85rem;
      color: rgba(34, 34, 96, 0.6);
    }
  }

  /* MENU */
  .menu-items {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 0.4rem;

    li {
      display: flex;
      align-items: center;
      gap: 0.8rem;
      padding: 0.7rem 0.8rem;
      border-radius: 12px;
      cursor: pointer;
      font-size: 0.95rem;
      color: rgba(34, 34, 96, 0.65);
      transition: all 0.3s ease;

      &:hover {
        background: rgba(34, 34, 96, 0.08);
        color: #222260;
      }
    }
  }

  /* ACTIVE */
  .active {
    background: rgba(34, 34, 96, 0.12);
    color: #222260;
    font-weight: 600;
  }

  /* SIGN OUT */
  .bottom-nav {
    li {
      display: flex;
      align-items: center;
      gap: 0.6rem;
      cursor: pointer;
      padding: 0.6rem;
      border-radius: 12px;
      color: rgba(34, 34, 96, 0.6);
      transition: 0.3s;

      &:hover {
        background: rgba(255, 0, 0, 0.08);
        color: #ff4d4d;
      }
    }
  }
`;

export default Navigation;
