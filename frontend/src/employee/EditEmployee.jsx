import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../api/api";
import "../styles/Employee.css";
function EditEmployee() {
const { id } = useParams();

const navigate = useNavigate();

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

const [countries, setCountries] = useState([]);
const [states, setStates] = useState([]);
const [cities, setCities] = useState([]);
const [skills, setSkills] = useState([]);

const [loading, setLoading] = useState(true);
useEffect(() => {

    getCountries();
    getStates();
    getCities();
    getSkills();
    getEmployee();

}, [id]);

    // -----------------------------
    // Get Employee Details
    // -----------------------------
   const getEmployee = async () => {

    try {

        setLoading(true);

        const response = await API.get(`employees/${id}/`);

        const emp = response.data;

        setEmployee({
            first_name: emp.first_name,
            last_name: emp.last_name,
            email: emp.email,
            mobile: emp.mobile,
            gender: emp.gender,
            dob: emp.dob,
            address: emp.address,
            country: emp.country,
            state: emp.state,
            city: emp.city,
            zip: emp.zip,
            account_type: emp.account_type,
            skills: emp.skills
                ? emp.skills.map(skill => skill.id)
                : [],
            profile_image: null,
            profile_image_url: emp.profile_image,
        });

    } catch (error) {

        console.log(error);

    } finally {

        setLoading(false);

    }

};
// -----------------------------
// Get Countries
// -----------------------------
const getCountries = async () => {
    try {
        const response = await API.get("countries/");
        setCountries(response.data);
    } catch (error) {
        console.log(error);
    }
};

// -----------------------------
// Get States
// -----------------------------
const getStates = async () => {
    try {
        const response = await API.get("states/");
        setStates(response.data);
    } catch (error) {
        console.log(error);
    }
};

// -----------------------------
// Get Cities
// -----------------------------
const getCities = async () => {
    try {
        const response = await API.get("cities/");
        setCities(response.data);
    } catch (error) {
        console.log(error);
    }
};

// -----------------------------
// Get Skills
// -----------------------------
const getSkills = async () => {
    try {
        const response = await API.get("skills/");
        setSkills(response.data);
    } catch (error) {
        console.log(error);
    }
};
const handleChange = (e) => {

    const { name, value } = e.target;

    setEmployee((prev) => ({
        ...prev,
        [name]: value,
    }));

};
const handleImage = (e) => {

    setEmployee((prev) => ({
    ...prev,
    profile_image: e.target.files[0],
}));

};
const handleSkill = (id) => {

    setEmployee((prev) => {

        if (prev.skills.includes(id)) {

            return {
                ...prev,
                skills: prev.skills.filter((skill) => skill !== id),
            };

        }

        return {
            ...prev,
            skills: [...prev.skills, id],
        };

    });

};
    // -----------------------------
    // Update Employee
    // -----------------------------
    const updateEmployee = async (e) => {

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
            formData.append("profile_image", employee.profile_image);
        }

        employee.skills.forEach((skill) => {
            formData.append("skills", skill);
        });

        await API.put(
            `employees/${id}/`,
            formData,
            {
                headers: {
                    "Content-Type": "multipart/form-data",
                },
            }
        );

        alert("Employee Updated Successfully");

        navigate("/dashboard/employees");

    } catch (error) {

        console.log(error.response?.data);

        alert("Unable to update employee");

    }

};
if (loading) {

    return (

        <div className="text-center mt-5">

            <h4>Loading...</h4>

        </div>

    );

}

    return (

        <div className="container mt-4">

            <div className="card shadow">

                <div className="card-header bg-warning">

                    <h3>Edit Employee</h3>

                </div>

                <div className="card-body">

                    <form onSubmit={updateEmployee}>

                        <div className="mb-3">

                            <label className="form-label">
                                First Name
                            </label>

                            <input
    type="text"
    className="form-control"
    name="first_name"
    value={employee.first_name}
    onChange={handleChange}
    required
/>

                        </div>

                        <div className="mb-3">

                            <label className="form-label">
                                Last Name
                            </label>

                            <input
    type="text"
    className="form-control"
    name="last_name"
    value={employee.last_name}
    onChange={handleChange}
    required
/>

                        </div>

                        <div className="mb-3">

                            <label className="form-label">
                                Email
                            </label>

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
    maxLength={10}
    pattern="[0-9]{10}"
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
    max={new Date().toISOString().split("T")[0]}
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
        onChange={(e) => {

    handleChange(e);

    setEmployee((prev) => ({
        ...prev,
        state: "",
        city: "",
    }));

}}
    >

        <option value="">Select Country</option>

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
    onChange={(e) => {

    handleChange(e);

    setEmployee((prev) => ({
        ...prev,
        city: "",
    }));

}}
>

<option value="">Select State</option>

{states
    .filter((state) => Number(state.country) === Number(employee.country))
    .map((state) => (

        <option
            key={state.id}
            value={state.id}
        >
            {state.state_name}
        </option>

))}

</select>

</div>

<div className="col-md-6 mb-3">

<label>City</label>

<select
    className="form-select"
    name="city"
    value={employee.city}
    onChange={handleChange}
>

<option value="">Select City</option>

{cities
    .filter((city) => Number(city.state) === Number(employee.state))
    .map((city) => (

        <option
            key={city.id}
            value={city.id}
        >
            {city.city_name}
        </option>

))}

</select>

</div>

 <div className="col-md-6 mb-3">

    <label>Upload Image</label>

    <input
        type="file"
        className="form-control"
        accept="image/*"
        onChange={handleImage}
    />

    {/* Existing Image Preview */}
    {!employee.profile_image && employee.profile_image_url && (

        <img
            src={`http://127.0.0.1:8001${employee.profile_image_url}`}
            alt="Employee"
            width="120"
            className="mt-3 rounded border"
        />

    )}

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
                        <button
                            type="submit"
                            className="btn btn-warning px-4 me-2"
                        >
                            Update Employee
                        </button>

                        <button
                            type="button"
                            className="btn btn-secondary"
                            onClick={() => navigate("/dashboard/employees")}
                        >
                            Cancel
                        </button>

                    </form>

                </div>

            </div>

        </div>

    );

}

export default EditEmployee;