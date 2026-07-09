import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import "../styles/Dashboard.css";

function DashboardLayout() {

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

export default DashboardLayout;