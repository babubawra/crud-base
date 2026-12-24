const BASE_URL = "http://localhost:9000/api/v1";

// 1. Get All Employees
export const getUsers = async () => {
    const response = await fetch(`${BASE_URL}/employees`, {
        method: "GET"
    });
    if (!response.ok) {
        throw new Error(`Failed to fetch users: ${response.status}`);
    }
    const result = await response.json();
    console.log("API Response:", result);
    return result.data;
};

// 2. Add User
export const addUser = async (data) => {
    const response = await fetch(`${BASE_URL}/employees`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    });
    const result = await response.json();
    if (!response.ok || result.action === false) {
        throw new Error(result.message || "Failed to add user");
    }
    return result;
};

// 3. Update User
export const updateUser = async (id, data) => {
    const response = await fetch(`${BASE_URL}/employees/${id}`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    });
    const result = await response.json();
    if (!response.ok || result.action === false) {
        throw new Error(result.message || "Failed to update user");
    }
    return result;
};

// 4. Delete User
export const deleteUser = async (id) => {
    const response = await fetch(`${BASE_URL}/employees/${id}`, {
        method: "DELETE"
    });
    if (response.status === 204) {
        return null;
    }
    const result = await response.json();
    if (!response.ok || result.action === false) {
        throw new Error(result.message || "Failed to delete user");
    }
    return result;
};