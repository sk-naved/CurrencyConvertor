import axios from 'axios';

let jwtToken = '';

const getAuthToken = async () => {
    if (jwtToken) return jwtToken;
    try {
        const res = await axios.post('http://localhost:5276/api/auth/login');
        jwtToken = res.data.token;
        return jwtToken;
    } catch (error) {
        console.error('Failed to get mock auth token', error);
        return null;
    }
};

const apiClient = axios.create({
    baseURL: 'http://localhost:5276/api',
});

apiClient.interceptors.request.use(async (config) => {
    const token = await getAuthToken();
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export default apiClient;
