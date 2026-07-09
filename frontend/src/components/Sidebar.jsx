import { NavLink, useNavigate } from "react-router-dom";
import { useState } from "react";
import "../styles/Sidebar.css";

function Sidebar() {

    const navigate = useNavigate();

    const [employeeOpen, setEmployeeOpen] = useState(true);
    const [moreOpen, setMoreOpen] = useState(false);
    const [settingsOpen, setSettingsOpen] = useState(false);

    const logout = () => {
        localStorage.removeItem("access");
        localStorage.removeItem("refresh");
        navigate("/");
    };

    return (

        <div className="sidebar">

            {/* Home */}

            <NavLink
                to="/dashboard/home"
                className={({ isActive }) =>
                    isActive ? "menu active" : "menu"
                }
            >
                🏠 Home
            </NavLink>

            {/* Employee */}

            <div
                className="menu dropdown-menu-title"
                onClick={() => setEmployeeOpen(!employeeOpen)}
            >
                <span>👥 Employee</span>
                <span>{employeeOpen ? "▼" : "►"}</span>
            </div>

            {employeeOpen && (

                <div className="submenu">

                    <NavLink
                        to="/dashboard/employees/add"
                        className={({ isActive }) =>
                            isActive
                                ? "submenu-item active"
                                : "submenu-item"
                        }
                    >
                        ➕ Create
                    </NavLink>

                    <NavLink
                        to="/dashboard/employees"
                        className={({ isActive }) =>
                            isActive
                                ? "submenu-item active"
                                : "submenu-item"
                        }
                    >
                        🔍 Search
                    </NavLink>

                </div>

            )}

            {/* More */}

            <div
                className="menu dropdown-menu-title"
                onClick={() => setMoreOpen(!moreOpen)}
            >
                <span>📂 More</span>
                <span>{moreOpen ? "▼" : "►"}</span>
            </div>

            {moreOpen && (

    <div className="submenu">

        <NavLink
            to="/dashboard/multiple-tabs"
            className={({ isActive }) =>
                isActive ? "submenu-item active" : "submenu-item"
            }
        >
            ☞ Multiple Tabs
        </NavLink>

        <NavLink
            to="/dashboard/more/menu"
            className={({ isActive }) =>
                isActive ? "submenu-item active" : "submenu-item"
            }
        >
            ☞ Menu
        </NavLink>

        <NavLink
            to="/dashboard/more/autocomplete"
            className={({ isActive }) =>
                isActive ? "submenu-item active" : "submenu-item"
            }
        >
            ☞ Autocomplete
        </NavLink>

        <NavLink
            to="/dashboard/more/collapsible"
            className={({ isActive }) =>
                isActive ? "submenu-item active" : "submenu-item"
            }
        >
            ☞ Collapsible Content
        </NavLink>

        <NavLink
            to="/dashboard/more/images"
            className={({ isActive }) =>
                isActive ? "submenu-item active" : "submenu-item"
            }
        >
            ☞ Images
        </NavLink>

        <NavLink
            to="/dashboard/more/slider"
            className={({ isActive }) =>
                isActive ? "submenu-item active" : "submenu-item"
            }
        >
            ☞ Slider
        </NavLink>

        <NavLink
            to="/dashboard/more/tooltips"
            className={({ isActive }) =>
                isActive ? "submenu-item active" : "submenu-item"
            }
        >
            ☞ Tooltips
        </NavLink>

        <NavLink
            to="/dashboard/more/popups"
            className={({ isActive }) =>
                isActive ? "submenu-item active" : "submenu-item"
            }
        >
            ☞ Popups
        </NavLink>

        <NavLink
            to="/dashboard/more/links"
            className={({ isActive }) =>
                isActive ? "submenu-item active" : "submenu-item"
            }
        >
            ☞ Links
        </NavLink>

        <NavLink
            to="/dashboard/more/css-properties"
            className={({ isActive }) =>
                isActive ? "submenu-item active" : "submenu-item"
            }
        >
            ☞ CSS Properties
        </NavLink>

        <NavLink
            to="/dashboard/more/iframes"
            className={({ isActive }) =>
                isActive ? "submenu-item active" : "submenu-item"
            }
        >
            ☞ iFrames
        </NavLink>

    </div>

)}
            {/* Settings */}

            <div
                className="menu dropdown-menu-title"
                onClick={() => setSettingsOpen(!settingsOpen)}
            >
                <span>⚙️ Settings</span>
                <span>{settingsOpen ? "▼" : "►"}</span>
            </div>

            {settingsOpen && (

                <div className="submenu">

                    <NavLink
                        to="/dashboard/change-password"
                        className="submenu-item"
                    >
                        Change Password
                    </NavLink>

                </div>

            )}


        </div>

    );
}

export default Sidebar;