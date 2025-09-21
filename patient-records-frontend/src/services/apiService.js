const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001/api';

class ApiService {
  constructor() {
    this.baseURL = API_BASE_URL;
    this.token = localStorage.getItem('patientCareUser')
      ? JSON.parse(localStorage.getItem('patientCareUser')).token
      : null;
  }

  setToken(token) {
    this.token = token;
  }

  clearToken() {
    this.token = null;
  }

  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...(this.token && { Authorization: `Bearer ${this.token}` }),
        ...options.headers,
      },
      ...options,
    };

    // Remove Content-Type for FormData
    if (options.body instanceof FormData) {
      delete config.headers['Content-Type'];
    }

    try {
      const response = await fetch(url, config);

      // Handle unauthorized responses
      if (response.status === 401) {
        localStorage.removeItem('patientCareUser');
        window.location.href = '/login';
        throw new Error('Unauthorized');
      }

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || `HTTP error! status: ${response.status}`);
      }

      return data;
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  // Authentication methods
  async login(credentials) {
    const response = await this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
    return response;
  }

  async register(userData) {
    const response = await this.request('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
    return response;
  }

  async getProfile() {
    const response = await this.request('/auth/profile');
    return response;
  }

  async updateProfile(userData) {
    const response = await this.request('/auth/profile', {
      method: 'PUT',
      body: JSON.stringify(userData),
    });
    return response;
  }

  async changePassword(passwordData) {
    const response = await this.request('/auth/change-password', {
      method: 'PUT',
      body: JSON.stringify(passwordData),
    });
    return response;
  }

  // Patient methods
  async getPatients(filters = {}) {
    const queryString = new URLSearchParams(filters).toString();
    const endpoint = `/patients${queryString ? `?${queryString}` : ''}`;
    const response = await this.request(endpoint);
    return response;
  }

  async getPatient(id) {
    const response = await this.request(`/patients/${id}`);
    return response;
  }

  async createPatient(patientData) {
    const response = await this.request('/patients', {
      method: 'POST',
      body: JSON.stringify(patientData),
    });
    return response;
  }

  async updatePatient(id, patientData) {
    const response = await this.request(`/patients/${id}`, {
      method: 'PUT',
      body: JSON.stringify(patientData),
    });
    return response;
  }

  async deletePatient(id) {
    const response = await this.request(`/patients/${id}`, {
      method: 'DELETE',
    });
    return response;
  }

  async getPatientStats() {
    const response = await this.request('/patients/stats/overview');
    return response;
  }

  // Health check
  async healthCheck() {
    try {
      const response = await this.request('/health');
      return response;
    } catch (error) {
      return { success: false, message: 'API not available' };
    }
  }
}

const apiService = new ApiService();
export default apiService;
