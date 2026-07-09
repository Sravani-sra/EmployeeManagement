import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/api";
import "../styles/Employee.css";

function AddEmployee() {
    

    // Employee State
    const [employee, setEmployee] = useState({
    first_name: "",
    last_name: "",
    email: "",
    mobile: "",
    gender: "",
    dob: "",
    address: "",
    country: "",
    state: "",
    city: "",
    zip: "",
    account_type: "",
    skills: [],
    profile_image: null,
});

    // Dropdown Data
    const [countries, setCountries] = useState([]);
    const [states, setStates] = useState([]);
    const [cities, setCities] = useState([]);
    const [skills, setSkills] = useState([]);
const navigate = useNavigate();
    useEffect(() => {
        getCountries();
        getStates();
        getCities();
        getSkills();
    }, []);
useEffect(() => {
    console.log("Countries Updated:", countries);
}, [countries]);
    // ---------------- Country ----------------
    const getCountries = async () => {
    try {
        const response = await API.get("countries/");

        console.log("Countries API:", response.data);

        setCountries(response.data);

    } catch (error) {
        console.log(error);
    }
};
    // ---------------- State ----------------
    const getStates = async () => {
        try {
            const response = await API.get("states/");
            console.log("States:",response.data);
            setStates(response.data);
        } catch (error) {
            console.log(error);
        }
    };

    // ---------------- City ----------------
    const getCities = async () => {
        try {
            const response = await API.get("cities/");
            console.log("Cities:",response.data);
            setCities(response.data);
        } catch (error) {
            console.log(error);
        }
    };

    // ---------------- Skills ----------------
    const getSkills = async () => {
        try {
            const response = await API.get("skills/");
            setSkills(response.data);
        } catch (error) {
            console.log(error);
        }
    };

    // ---------------- Handle Input ----------------
    const handleChange = (e) => {
    const { name, value } = e.target;

    console.log("Changed:", name, value);

    setEmployee((prev) => {
        const updated = {
            ...prev,
            [name]: value,
        };

        console.log("Updated Employee:", updated);

        return updated;
    });
};
    // ---------------- Image ----------------
    const handleImage = (e) => {

        setEmployee({
    ...employee,
    profile_image: e.target.files[0],
});

    };

    // ---------------- Skills ----------------
    const handleSkill = (id) => {

        if (employee.skills.includes(id)) {

            setEmployee({
                ...employee,
                skills: employee.skills.filter(skill => skill !== id),
            });

        } else {

            setEmployee({
                ...employee,
                skills: [...employee.skills, id],
            });

        }

    };
    const saveEmployee = async (e) => {

    e.preventDefault();

    try {

        const formData = new FormData();

        formData.append("first_name", employee.first_name);
        formData.append("last_name", employee.last_name);
        formData.append("email", employee.email);
        formData.append("mobile", employee.mobile);
        formData.append("gender", employee.gender);
        formData.append("dob", employee.dob);
        formData.append("address", employee.address);
        formData.append("country", employee.country);
        formData.append("state", employee.state);
        formData.append("city", employee.city);
        formData.append("zip", employee.zip);
        formData.append("account_type", employee.account_type);

        if (employee.profile_image) {

            formData.append(
                "profile_image",
                employee.profile_image
            );

        }

        employee.skills.forEach((skill) => {

            formData.append("skills", skill);

        });

        const response = await API.post(
            "employees/",
            formData,
            {
                headers: {
                    "Content-Type": "multipart/form-data",
                },
            }
        );

        console.log(response.data);

        alert("Employee Added Successfully");

        navigate("/dashboard/employees");

    } catch (error) {

    console.log(error.response.data);

    alert(JSON.stringify(error.response.data, null, 2));

}

};

    return (

        <div className="container mt-4">

            <div className="card p-4 shadow">

                <h2 className="mb-4 text-center">
                    Add Employee
                </h2>

                <form onSubmit={saveEmployee}>

                    <div className="row">


                        <div className="col-md-6 mb-3">
                            <label>First Name</label>
                            <input
                                className="form-control"
                                name="first_name"
                                value={employee.first_name}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="col-md-6 mb-3">
                            <label>Last Name</label>
                            <input
                                className="form-control"
                                name="last_name"
                                value={employee.last_name}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="col-md-6 mb-3">
                            <label>Email</label>
                            <input
                                type="email"
                                className="form-control"
                                name="email"
                                value={employee.email}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="col-md-6 mb-3">
                            <label>Mobile</label>
                            <input
                                className="form-control"
                                name="mobile"
                                value={employee.mobile}
                                onChange={handleChange}
                                required
                            />
                        </div>

                       <div className="col-md-6 mb-3">

    <label className="form-label">Gender</label>

    <div>

        <input
            type="radio"
            name="gender"
            value="Male"
            checked={employee.gender === "Male"}
            onChange={handleChange}
        />

        <span className="ms-1 me-3">Male</span>

        <input
            type="radio"
            name="gender"
            value="Female"
            checked={employee.gender === "Female"}
            onChange={handleChange}
        />

        <span className="ms-1 me-3">Female</span>

        <input
            type="radio"
            name="gender"
            value="Other"
            checked={employee.gender === "Other"}
            onChange={handleChange}
        />

        <span className="ms-1">Other</span>

    </div>

</div>
                        <div className="col-md-6 mb-3">
                            <label>Date of Birth</label>
                            <input
                                type="date"
                                className="form-control"
                                name="dob"
                                value={employee.dob}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="col-md-6 mb-3">
                            <label>Country</label>

                            <select
                                className="form-select"
                                name="country"
                                value={employee.country}
                                onChange={handleChange}
                                
                            >
                                <option value="">Select Country</option>

                                {countries.map((country) => {

    console.log("Rendering Country:", country);

    return (
        <option
            key={country.id}
            value={country.id}
        >
            {country.country_name}
        </option>
    );

})}

<p>Total Countries: {countries.length}</p>
                            </select>
                            </div>
                            <p>Selected Country: {employee.country}</p>
                            <div className="col-md-6 mb-3">

    <label>ZIP Code</label>

    <input
        className="form-control"
        name="zip"
        value={employee.zip}
        onChange={handleChange}
    />

</div>
<div className="col-md-6 mb-3">

    <label>Account Type</label>

    <select
        className="form-select"
        name="account_type"
        value={employee.account_type}
        onChange={handleChange}
    >

        <option value="">Select Account Type</option>

        <option value="Saving">Saving</option>

        <option value="Current">Current</option>

    </select>

</div>
<div className="col-md-6 mb-3">

<label>State</label>

<select
    className="form-select"
    name="state"
    value={employee.state}
    onChange={handleChange}
    required
    
>

<option value="">Select State</option>

{states.map((state)=>(

<option
    key={state.id}
    value={state.id}
>
    {state.state_name}
</option>

))}

</select>

</div>
<p>Selected State: {employee.state}</p>

<div className="col-md-6 mb-3">

<label>City</label>

<select
    className="form-select"
    name="city"
    value={employee.city}
    onChange={handleChange}
    required
>

<option value="">Select City</option>

{cities.map((city)=>(

<option
    key={city.id}
    value={city.id}
>
    {city.city_name}
</option>

))}

</select>

</div>
<p>Selected City: {employee.city}</p>


                        <div className="col-md-6 mb-3">
                            <label>Upload Image</label>

                            <input
type="file"
className="form-control"
accept="image/*"
onChange={handleImage}
/>
                        </div>

                        <div className="col-md-12 mb-3">
                            <label>Skills</label>

                            <br />

                            {skills.map((skill) => (

                                <div
                                    key={skill.id}
                                    className="form-check form-check-inline"
                                >

                                    <input
                                        className="form-check-input"
                                        type="checkbox"
                                        checked={employee.skills.includes(skill.id)}
                                        onChange={() => handleSkill(skill.id)}
                                    />

                                    <label className="form-check-label">
                                        {skill.skill_name}
                                    </label>

                                </div>

                            ))}

                        </div>

                       <div className="col-md-12 mb-3">

    <label>Address</label>

    <textarea
        className="form-control"
        rows="4"
        name="address"
        value={employee.address}
        onChange={handleChange}
    />

</div>

                    </div>

                    <button
type="submit"
className="btn btn-success px-4 me-2"
>
                        Save Employee
                    </button>

                    <button
    type="button"
    className="btn btn-secondary px-4"
    onClick={() => navigate("/dashboard/employees")}
>
    Cancel
</button>

                </form>

            </div>

        </div>

    );

}

export default AddEmployee;