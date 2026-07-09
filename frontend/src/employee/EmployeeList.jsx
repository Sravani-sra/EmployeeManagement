import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/api";

function EmployeeList() {

    const navigate = useNavigate();

    // ==========================
    // Employee Data
    // ==========================

    const [employees, setEmployees] = useState([]);

    const [countries, setCountries] = useState([]);
    const [states, setStates] = useState([]);
    const [cities, setCities] = useState([]);

    // ==========================
    // Search
    // ==========================

    const [search, setSearch] = useState("");

    // ==========================
    // Filters
    // ==========================

    const [countryFilter, setCountryFilter] = useState("");
    const [stateFilter, setStateFilter] = useState("");
    const [cityFilter, setCityFilter] = useState("");
    const [genderFilter, setGenderFilter] = useState("");

    // ==========================
    // Pagination
    // ==========================

    const [currentPage, setCurrentPage] = useState(1);
    const [rowsPerPage, setRowsPerPage] = useState(10);

    // ==========================
    // Sorting
    // ==========================

    const [sortField, setSortField] = useState("");
    const [sortOrder, setSortOrder] = useState("asc");

    // ==========================
    // Filter Dropdowns
    // ==========================

    const filteredStates = states.filter((state) => {

        if (countryFilter === "") return true;

        return Number(state.country) === Number(countryFilter);

    });

    const filteredCities = cities.filter((city) => {

        if (stateFilter === "") return true;

        return Number(city.state) === Number(stateFilter);

    });

    // ==========================
    // Load Data
    // ==========================

    useEffect(() => {

        getEmployees();
        getCountries();
        getStates();
        getCities();

    }, []);

    // ==========================
    // Reset Page when Filters Change
    // ==========================

    useEffect(() => {

        setCurrentPage(1);

    }, [

        search,
        countryFilter,
        stateFilter,
        cityFilter,
        genderFilter,
        rowsPerPage

    ]);

    // ==========================
// Employee List
// ==========================

const getEmployees = async () => {

    try {

        const response = await API.get("employees/");

        console.log("Employee API:", response.data);

        setEmployees(response.data.data);

    } catch (error) {

        console.log(error);

        alert("Unable to load employees.");

    }

};

// ==========================
// Countries
// ==========================

const getCountries = async () => {

    try {

        const response = await API.get("countries/");

        setCountries(response.data);

    } catch (error) {

        console.log(error);

    }

};

// ==========================
// States
// ==========================

const getStates = async () => {

    try {

        const response = await API.get("states/");

        setStates(response.data);

    } catch (error) {

        console.log(error);

    }

};

// ==========================
// Cities
// ==========================

const getCities = async () => {

    try {

        const response = await API.get("cities/");

        setCities(response.data);

    } catch (error) {

        console.log(error);

    }

};

// ==========================
// Delete Employee
// ==========================

const deleteEmployee = async (id, name) => {

    const confirmDelete = window.confirm(
        `Delete employee "${name}"?`
    );

    if (!confirmDelete) return;

    try {

        await API.delete(`employees/${id}/`);

        alert("Employee Deleted Successfully");

        getEmployees();

    } catch (error) {

        console.log(error);

        alert("Unable to Delete Employee");

    }

};

// ==========================
// Search & Filters
// ==========================

const filteredEmployees = employees.filter((employee) => {

    const matchesSearch =

        (employee.first_name || "")
            .toLowerCase()
            .includes(search.toLowerCase()) ||

        (employee.last_name || "")
            .toLowerCase()
            .includes(search.toLowerCase()) ||

        (employee.email || "")
            .toLowerCase()
            .includes(search.toLowerCase());

    const matchesCountry =
        countryFilter === "" ||
        Number(employee.country) === Number(countryFilter);

    const matchesState =
        stateFilter === "" ||
        Number(employee.state) === Number(stateFilter);

    const matchesCity =
        cityFilter === "" ||
        Number(employee.city) === Number(cityFilter);

    const matchesGender =
        genderFilter === "" ||
        employee.gender === genderFilter;

    return (

        matchesSearch &&
        matchesCountry &&
        matchesState &&
        matchesCity &&
        matchesGender

    );

});

// ==========================
// Sorting
// ==========================

const sortedEmployees = [...filteredEmployees].sort((a, b) => {

    if (!sortField) return 0;

    let valueA = a[sortField] || "";
    let valueB = b[sortField] || "";

    valueA = valueA.toString().toLowerCase();
    valueB = valueB.toString().toLowerCase();

    if (sortOrder === "asc") {

        return valueA.localeCompare(valueB);

    }

    return valueB.localeCompare(valueA);

});

// ==========================
// Pagination
// ==========================

const totalEmployees = sortedEmployees.length;

const indexOfLastEmployee =
    currentPage * rowsPerPage;

const indexOfFirstEmployee =
    indexOfLastEmployee - rowsPerPage;

const currentEmployees =
    sortedEmployees.slice(
        indexOfFirstEmployee,
        indexOfLastEmployee
    );

const totalPages = Math.ceil(
    totalEmployees / rowsPerPage
);

// ==========================
// Sorting Function
// ==========================

const handleSort = (field) => {

    if (sortField === field) {

        setSortOrder(
            sortOrder === "asc"
                ? "desc"
                : "asc"
        );

    } else {

        setSortField(field);
        setSortOrder("asc");

    }

};

    // ==========================
// JSX
// ==========================
return (
<div className="container mt-4">

    {/* Header */}

    <div className="d-flex justify-content-between align-items-center mb-4">

        <h2>Employee List</h2>

        <button
            className="btn btn-primary"
            onClick={() => navigate("/dashboard/employees/add")}
        >
            + Create Employee
        </button>

    </div>

    {/* Search & Filters */}

    <div className="row mb-4">

        {/* Search */}

        <div className="col-md-3">

            <input
                type="text"
                className="form-control"
                placeholder="Search Employee..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

        </div>

        {/* Country */}

        <div className="col-md-2">

            <select
                className="form-select"
                value={countryFilter}
                onChange={(e) => {

                    setCountryFilter(e.target.value);
                    setStateFilter("");
                    setCityFilter("");

                }}
            >

                <option value="">All Countries</option>

                {countries.map((country) => (

                    <option
                        key={country.id}
                        value={country.id}
                    >
                        {country.country_name}
                    </option>

                ))}

            </select>

        </div>

        {/* State */}

        <div className="col-md-2">

            <select
                className="form-select"
                value={stateFilter}
                onChange={(e) => {

                    setStateFilter(e.target.value);
                    setCityFilter("");

                }}
            >

                <option value="">All States</option>

                {filteredStates.map((state) => (

                    <option
                        key={state.id}
                        value={state.id}
                    >
                        {state.state_name}
                    </option>

                ))}

            </select>

        </div>

        {/* City */}

        <div className="col-md-2">

            <select
                className="form-select"
                value={cityFilter}
                onChange={(e) =>
                    setCityFilter(e.target.value)
                }
            >

                <option value="">All Cities</option>

                {filteredCities.map((city) => (

                    <option
                        key={city.id}
                        value={city.id}
                    >
                        {city.city_name}
                    </option>

                ))}

            </select>

        </div>

        {/* Gender */}

        <div className="col-md-2">

            <select
                className="form-select"
                value={genderFilter}
                onChange={(e) =>
                    setGenderFilter(e.target.value)
                }
            >

                <option value="">All Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>

            </select>

        </div>

    </div>

    {/* Employee Table */}

    <table className="table table-bordered table-hover">

        <thead className="table-dark">

            <tr>

                <th>S.No</th>

                <th>Image</th>

                <th
                    style={{ cursor: "pointer" }}
                    onClick={() => handleSort("first_name")}
                >
                    First Name
                    {sortField === "first_name" &&
                        (sortOrder === "asc" ? " ▲" : " ▼")}
                </th>

                <th
                    style={{ cursor: "pointer" }}
                    onClick={() => handleSort("last_name")}
                >
                    Last Name
                    {sortField === "last_name" &&
                        (sortOrder === "asc" ? " ▲" : " ▼")}
                </th>

                <th
                    style={{ cursor: "pointer" }}
                    onClick={() => handleSort("email")}
                >
                    Email
                    {sortField === "email" &&
                        (sortOrder === "asc" ? " ▲" : " ▼")}
                </th>

                <th
                    style={{ cursor: "pointer" }}
                    onClick={() => handleSort("mobile")}
                >
                    Mobile
                    {sortField === "mobile" &&
                        (sortOrder === "asc" ? " ▲" : " ▼")}
                </th>

                <th
                    style={{ cursor: "pointer" }}
                    onClick={() => handleSort("gender")}
                >
                    Gender
                    {sortField === "gender" &&
                        (sortOrder === "asc" ? " ▲" : " ▼")}
                </th>

                <th>Country</th>

                <th>State</th>

                <th>City</th>

                <th>Actions</th>

            </tr>

        </thead>

        <tbody>

            {currentEmployees.length > 0 ? (

                currentEmployees.map((employee, index) => (

                    <tr key={employee.id}>

                        <td>
                            {indexOfFirstEmployee + index + 1}
                        </td>

                        <td>

                            {employee.profile_image ? (

                                <img
                                    src={`http://127.0.0.1:8001${employee.profile_image}`}
                                    alt="Employee"
                                    width="60"
                                    height="60"
                                    className="rounded"
                                />

                            ) : (

                                <span>No Image</span>

                            )}

                        </td>

                        <td>{employee.first_name}</td>

                        <td>{employee.last_name}</td>

                        <td>{employee.email}</td>

                        <td>{employee.mobile}</td>

                        <td>{employee.gender}</td>

                        <td>

                            {countries.find(
                                c => c.id === employee.country
                            )?.country_name || "-"}

                        </td>

                        <td>

                            {states.find(
                                s => s.id === employee.state
                            )?.state_name || "-"}

                        </td>

                        <td>

                            {cities.find(
                                c => c.id === employee.city
                            )?.city_name || "-"}

                        </td>

                        <td>

                            <button
                                className="btn btn-info btn-sm me-2"
                                onClick={() =>
                                    navigate(`/dashboard/employees/view/${employee.id}`)
                                }
                            >
                                View
                            </button>

                            <button
                                className="btn btn-primary btn-sm me-2"
                                onClick={() =>
                                    navigate(`/dashboard/employees/edit/${employee.id}`)
                                }
                            >
                                Edit
                            </button>

                            <button
                                className="btn btn-danger btn-sm"
                                onClick={() =>
                                    deleteEmployee(
                                        employee.id,
                                        employee.first_name
                                    )
                                }
                            >
                                Delete
                            </button>

                        </td>

                    </tr>

                ))

            ) : (

                <tr>

                    <td
                        colSpan="11"
                        className="text-center"
                    >
                        No Employees Found
                    </td>

                </tr>

            )}

        </tbody>

    </table>
  {/* ==========================
    Rows Per Page
========================== */}

<div className="d-flex justify-content-between align-items-center mt-3">

    <div>

        <label className="me-2 fw-bold">
            Rows Per Page
        </label>

        <select
            className="form-select d-inline w-auto"
            value={rowsPerPage}
            onChange={(e) => {

                setRowsPerPage(Number(e.target.value));
                setCurrentPage(1);

            }}
        >

            <option value={10}>10</option>
            <option value={20}>20</option>
            <option value={50}>50</option>
            <option value={100}>100</option>

        </select>

    </div>

    <div>

        <strong>

            Showing

            {" "}

            {totalEmployees === 0
                ? 0
                : indexOfFirstEmployee + 1}

            -

            {Math.min(
                indexOfLastEmployee,
                totalEmployees
            )}

            {" "}of{" "}

            {totalEmployees}

            {" "}Employees

        </strong>

    </div>

</div>

{/* ==========================
    Pagination
========================== */}

<div className="d-flex justify-content-center align-items-center mt-4">

    <button
        className="btn btn-outline-primary me-2"
        disabled={currentPage === 1}
        onClick={() =>
            setCurrentPage(currentPage - 1)
        }
    >
        Previous
    </button>

    {

        Array.from(
            { length: totalPages },
            (_, index) => (

                <button

                    key={index}

                    className={`btn me-2 ${
                        currentPage === index + 1
                            ? "btn-primary"
                            : "btn-outline-primary"
                    }`}

                    onClick={() =>
                        setCurrentPage(index + 1)
                    }

                >

                    {index + 1}

                </button>

            ))

    }

    <button
        className="btn btn-outline-primary"
        disabled={currentPage === totalPages || totalPages === 0}
        onClick={() =>
            setCurrentPage(currentPage + 1)
        }
    >
        Next
    </button>

</div>

</div>
);

}

export default EmployeeList;  