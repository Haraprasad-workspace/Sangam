import React from "react";
import { Link } from "react-router-dom";

// ✅ Import all icons properly
import homeIcon from "../assets/home_icon.svg";
import profileIcon from "../assets/profile_icon.svg";
import logoutIcon from "../assets/logout_icon.svg";
import writeIcon from "../assets/write_icon.svg";
import notificationIcon from "../assets/notification_bell_icon.svg";

const Navbar = () => {
  return (
    <>
      <nav className="sangam-sidebar font-sans" aria-label="Primary navigation">
        <span className="sangam-sidebar-brand">Sangam</span>
        <Link className="sangam-sidebar-link" to="/home">
          <img src={homeIcon} alt="" />
          <span>Home</span>
        </Link>
        <Link className="sangam-sidebar-link" to="/postThought">
          <img src={writeIcon} alt="" />
          <span>Write</span>
        </Link>
        <Link className="sangam-sidebar-link" to="/notification">
          <img src={notificationIcon} alt="" />
          <span>Alerts</span>
        </Link>
        <Link className="sangam-sidebar-link" to="/profile">
          <img src={profileIcon} alt="" />
          <span>Profile</span>
        </Link>
        <Link className="sangam-sidebar-link sangam-sidebar-logout" to="/logout">
          <img src={logoutIcon} alt="" />
          <span>Log out</span>
        </Link>
      </nav>

      {/* Mobile Navbar (Bottom Sticky) */}
      <div className="flex md:hidden fixed bottom-0 left-0 right-0 h-14 bg-surface border-t border-border shadow-card justify-around items-center z-50">
        <div className="rounded-full border-2 border-transparent p-2">
        <Link to="/home">
          <img className="w-6" src={homeIcon} alt="Home" />
        </Link>
      </div>
        <div className="rounded-full border-2 border-transparent p-2">
          <Link to="/postThought">
            <img className="w-6" src={writeIcon} alt="Write" />
          </Link>
        </div>
        <div className="rounded-full border-2 border-transparent p-2">
        <Link to="/logout">
          <img className="w-6" src={logoutIcon} alt="Logout" />
        </Link>
        </div>
        <div className="rounded-full border-2 border-transparent p-2">
        <Link to="/notification">
          <img className="w-6" src={notificationIcon} alt="Notification" />
        </Link>
        </div>
        <div className="rounded-full border-2 border-transparent p-2">
        <Link to="/profile">
          <img className="w-6" src={profileIcon} alt="Profile" />
        </Link>
        </div>
    </div>
    </>
  );
};

export default Navbar;
