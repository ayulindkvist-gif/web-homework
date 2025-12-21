const API_BASE_URL = 'http://localhost:3001/api';

export async function apiGet(endpoint) {
    try {
        const response = await fetch(`${API_BASE_URL}${endpoint}`);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        return await response.json();
    } catch (error) {
        console.error(`Error fetching ${endpoint}:`, error);
        throw error;
    }
}

export async function apiPost(endpoint, data) {
    try {
        const response = await fetch(`${API_BASE_URL}${endpoint}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data)
        });
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        return await response.json();
    } catch (error) {
        console.error(`Error posting to ${endpoint}:`, error);
        throw error;
    }
}

export async function apiPut(endpoint, data) {
    try {
        const jsonData = JSON.stringify(data);
        console.log(`PUT ${endpoint}, data size: ${jsonData.length} bytes`);
        const response = await fetch(`${API_BASE_URL}${endpoint}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: jsonData
        });
        if (!response.ok) {
            const errorText = await response.text();
            console.error(`HTTP error! status: ${response.status}, body: ${errorText}`);
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const result = await response.json();
        console.log(`PUT ${endpoint} successful`);
        return result;
    } catch (error) {
        console.error(`Error putting to ${endpoint}:`, error);
        throw error;
    }
}

export async function apiPatch(endpoint, data) {
    try {
        const response = await fetch(`${API_BASE_URL}${endpoint}`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data)
        });
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        return await response.json();
    } catch (error) {
        console.error(`Error patching ${endpoint}:`, error);
        throw error;
    }
}

export async function apiDelete(endpoint) {
    try {
        const response = await fetch(`${API_BASE_URL}${endpoint}`, {
            method: 'DELETE'
        });
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        return await response.json();
    } catch (error) {
        console.error(`Error deleting ${endpoint}:`, error);
        throw error;
    }
}

export const habitsAPI = {
    getAll: () => apiGet('/habits'),
    getById: (id) => apiGet(`/habits/${id}`),
    create: (habit) => apiPost('/habits', habit),
    update: (id, habit) => apiPut(`/habits/${id}`, habit),
    patch: (id, updates) => apiPatch(`/habits/${id}`, updates),
    delete: (id) => apiDelete(`/habits/${id}`)
};

export const profileAPI = {
    get: () => apiGet('/profile'),
    update: (profile) => apiPut('/profile', profile)
};

export const settingsAPI = {
    get: () => apiGet('/settings'),
    update: (settings) => apiPut('/settings', settings)
};

