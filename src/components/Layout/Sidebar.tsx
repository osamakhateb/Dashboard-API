import React from 'react';
import { Nav } from 'react-bootstrap';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import './Sidebar.css';
import logo from '../../assets/img/dashboard/Logo (1).svg'; 
import userPlaceholder from '../../assets/img/dashboard/Vector.svg';
import iconProducts from '../../assets/img/dashboard/Vector.svg';
import iconFavorites from '../../assets/img/dashboard/bookmark 1.svg';
import iconOrders from '../../assets/img/dashboard/bookmark 1.svg';
import iconLogout from '../../assets/img/dashboard/sign-out-alt 1.svg';


interface SidebarProps {
    isOpen?: boolean;
}
const Sidebar: React.FC<SidebarProps> = ({ isOpen = true }) => {
    const location = useLocation();
    const navigate = useNavigate();

    const user = JSON.parse(localStorage.getItem("user") || "{}");

    const menuItems = [
        { path: '/', label: 'Products', icon: iconProducts },
        { path: '/favorites', label: 'Favorites', icon: iconFavorites },
        { path: '/orders', label: 'Order list', icon: iconOrders },
    ];

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/login");
    };

    return (
        <div className={`custom-sidebar ${isOpen ? 'open' : 'closed'}`}>
                        <div className="sidebar-logo">
                <img src={logo} alt="logo" />
            </div>
            <div className="sidebar-user">
                <img 
                    src={user.profileImage || userPlaceholder}
                    className="user-img"
                    alt="user"
                />
                <h5 className="user-name">
                    {user.first_name} {user.last_name}
                </h5>
            </div>
            <Nav className="flex-column sidebar-menu">
                {menuItems.map((item) => (
                    <Nav.Link
                        as={Link}
                        to={item.path}
                        key={item.path}
                        className={`menu-item ${location.pathname === item.path ? "active" : ""}`}
                    >
                        <img src={item.icon} className="menu-icon" alt="" />
                        {item.label}
                    </Nav.Link>
                ))}
                <Nav.Link onClick={handleLogout} className="menu-item logout">
                    <img src={iconLogout} className="menu-icon" alt="" />
                    Logout
                </Nav.Link>
            </Nav>
        </div>
    );
};

export default Sidebar;