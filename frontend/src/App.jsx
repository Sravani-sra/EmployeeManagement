import {
    BrowserRouter,
    Routes,
    Route,
    Navigate,
} from "react-router-dom";

import Login from "./pages/Login";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";

import ProtectedRoute from "./components/ProtectedRoute";

import EmployeeList from "./employee/EmployeeList";
import AddEmployee from "./employee/AddEmployee";
import EditEmployee from "./employee/EditEmployee";
import ViewEmployee from "./employee/ViewEmployee";
import MultipleTabs from "./pages/MultipleTabs";
import Menu from "./pages/Menu";
import Autocomplete from "./pages/Autocomplete";
import Collapsible from "./pages/Collapsible";
import Images from "./pages/Images";
import Slider from "./pages/Slider";
import Tooltips from "./pages/Tooltips";
import Popups from "./pages/Popups";
import Links from "./pages/Links";
import CssProperties from "./pages/CssProperties";
import IFrames from "./pages/IFrames";
function App() {

    return (

        <BrowserRouter>

            <Routes>

                {/* Login */}

                <Route
                    path="/"
                    element={<Login />}
                />

                {/* Protected Dashboard */}

                <Route
                    path="/dashboard"
                    element={
                        <ProtectedRoute>
                            <Dashboard />
                        </ProtectedRoute>
                    }
                >

                    {/* Default Dashboard Page */}

                    <Route
                        index
                        element={<Navigate to="home" replace />}
                    />

                    {/* Home */}

                    <Route
                        path="home"
                        element={<Home />}
                    />

                    {/* Employee */}

                    <Route
                        path="employees"
                        element={<EmployeeList />}
                    />

                    <Route
                        path="employees/add"
                        element={<AddEmployee />}
                    />

                    <Route
                        path="employees/edit/:id"
                        element={<EditEmployee />}
                    />

                    <Route
                        path="employees/view/:id"
                        element={<ViewEmployee />}
                    />
                    <Route path="multiple-tabs" element={<MultipleTabs />} />
<Route path="more/menu" element={<Menu />} />
<Route path="more/autocomplete" element={<Autocomplete />} />
<Route path="more/collapsible" element={<Collapsible />} />
<Route path="more/images" element={<Images />} />
<Route path="more/slider" element={<Slider />} />
<Route path="more/tooltips" element={<Tooltips />} />
<Route path="more/popups" element={<Popups />} />
<Route path="more/links" element={<Links />} />
<Route path="more/css-properties" element={<CssProperties />} />
<Route path="more/iframes" element={<IFrames />} />

                </Route>

                {/* Invalid URL */}

                <Route
                    path="*"
                    element={<Navigate to="/" replace />}
                />

            </Routes>

        </BrowserRouter>

    );

}

export default App;