import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import "../styles/Dashboard.css";

function Dashboard() {
    return (
        <>
            <Navbar />

            <div className="dashboard-container">
                <Sidebar />

                <div className="dashboard-content">
                    <Outlet />
                </div>
            </div>
        </>
    );
}

export default Dashboard;