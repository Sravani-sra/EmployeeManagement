import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../api/api";

function ViewEmployee() {

    const { id } = useParams();

    const navigate = useNavigate();

    const [employee, setEmployee] = useState(null);

    const [loading, setLoading] = useState(true);

    // ==========================
    // Load Employee
    // ==========================

    useEffect(() => {

        getEmployee();

    }, []);

    // ==========================
    // Get Employee
    // ==========================

    const getEmployee = async () => {

        try {

            const response = await API.get(`employees/${id}/`);

            console.log(response.data);

            setEmployee(response.data);

        }

        catch (error) {

            console.log(error);

            alert("Unable to load employee details.");

        }

        finally {

            setLoading(false);

        }

    };

    // ==========================
    // Loading
    // ==========================

    if (loading) {

        return (

            <div className="container mt-5 text-center">

                <h4>Loading Employee Details...</h4>

            </div>

        );

    }

    if (!employee) {

        return (

            <div className="container mt-5 text-center">

                <h4>Employee Not Found</h4>

            </div>

        );

    }

    // ==========================
    // JSX
    // ==========================

    return (

        <div className="container mt-4">

            <div className="card shadow">

                <div className="card-header bg-info text-white">

                    <h3>Employee Details</h3>

                </div>

                <div className="card-body">

                    <div className="text-center mb-4">

                        {employee.profile_image ? (

                            <img
                                src={`http://127.0.0.1:8001${employee.profile_image}`}
                                alt="Employee"
                                width="150"
                                height="150"
                                className="rounded-circle border"
                            />

                        ) : (

                            <h5>No Image Available</h5>

                        )}

                    </div>

                    <table className="table table-bordered">

                        <tbody>

                            <tr>
                                <th width="30%">Employee ID</th>
                                <td>{employee.id}</td>
                            </tr>

                            <tr>
                                <th>First Name</th>
                                <td>{employee.first_name}</td>
                            </tr>

                            <tr>
                                <th>Last Name</th>
                                <td>{employee.last_name}</td>
                            </tr>

                            <tr>
                                <th>Email</th>
                                <td>{employee.email}</td>
                            </tr>

                            <tr>
                                <th>Mobile</th>
                                <td>{employee.mobile}</td>
                            </tr>

                            <tr>
                                <th>Gender</th>
                                <td>{employee.gender}</td>
                            </tr>

                            <tr>
                                <th>Date of Birth</th>
                                <td>{employee.dob}</td>
                            </tr>

                            <tr>
                                <th>Address</th>
                                <td>{employee.address}</td>
                            </tr>

                            <tr>
                                <th>ZIP Code</th>
                                <td>{employee.zip}</td>
                            </tr>

                            <tr>
                                <th>Account Type</th>
                                <td>{employee.account_type}</td>
                            </tr>

                            <tr>
                                <th>Country</th>
                                <td>
                                    {employee.country_name ||
                                        employee.country?.country_name ||
                                        employee.country ||
                                        "-"}
                                </td>
                            </tr>

                            <tr>
                                <th>State</th>
                                <td>
                                    {employee.state_name ||
                                        employee.state?.state_name ||
                                        employee.state ||
                                        "-"}
                                </td>
                            </tr>

                            <tr>
                                <th>City</th>
                                <td>
                                    {employee.city_name ||
                                        employee.city?.city_name ||
                                        employee.city ||
                                        "-"}
                                </td>
                            </tr>

                            <tr>
                                <th>Skills</th>

                                <td>

                                    {employee.skills &&
                                    employee.skills.length > 0 ? (

                                        employee.skills
                                            .map((skill) =>
                                                skill.skill_name
                                                    ? skill.skill_name
                                                    : skill
                                            )
                                            .join(", ")

                                    ) : (

                                        "No Skills"

                                    )}

                                </td>

                            </tr>

                        </tbody>

                    </table>

                    <div className="text-center mt-4">

                        <button
                            className="btn btn-secondary me-2"
                            onClick={() =>
                                navigate("/dashboard/employees")
                            }
                        >
                            Back
                        </button>

                        <button
                            className="btn btn-primary"
                            onClick={() =>
                                navigate(
                                    `/dashboard/employees/edit/${employee.id}`
                                )
                            }
                        >
                            Edit Employee
                        </button>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default ViewEmployee;