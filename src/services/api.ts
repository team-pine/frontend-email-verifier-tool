import axios from 'axios';
import axiosRetry from 'axios-retry'; // TypeScript should now recognize this with @types/axios-retry
const API_URL = 'http://localhost:3000/api';

const axiosInstance = axios.create({
  baseURL: API_URL,
  // timeout: 10000,
  headers: { 'Content-Type': 'application/json' }, // Default for JSON, overridden for multipart
});


// Configure axios-retry for axiosInstance

axiosRetry(axiosInstance, {

  retries: 2, // Number of retry attempts

  retryDelay: axiosRetry.exponentialDelay, // Exponential backoff (e.g., 0s, 1s, 3s)

  retryCondition: (error) => {

    // Retry on network errors or 5xx server errors

    return axiosRetry.isNetworkOrIdempotentRequestError(error) || error.response?.status >= 500;

  },

  shouldResetTimeout: true, // Reset timeout on each retry

});


export interface VerifyEmailResponse {
  isValid: boolean;
  isUndetermined: boolean;
 error?: { message?: string } | null;
}

// Define and export the BulkEmailResponse interface
export interface EmailResult {

  email: string;

  details: VerifyEmailResponse;

}



export interface InvalidEmailResult {

  email: string;

  reason: VerifyEmailResponse & { error?: { message?: string } | null };

}



export interface BulkEmailResponse {

  message: string;

  validEmails: {

    count: number;

    list: EmailResult[];

  };

  invalidEmails: {

    count: number;

    list: InvalidEmailResult[];

  };
  totalScanned?: number;
  catchAllEmails?: number;
  spamTraps?: number;
}

interface AuthResponse {
  user: { id: string; email: string; name?: string };
  token: string;
}

export const login = async (email: string, password: string): Promise<AuthResponse> => {
  try {
    const response = await axiosInstance.post('/auth/login', { email, password });
    return response.data;
  } catch (error) {
    if (error.response) {
      console.log('Server response:', error.response.data);
      throw error.response.data?.error || 'Login failed due to server response';
    } else if (error.request) {
      throw 'Network error: Unable to connect to the server';
    } else {
      throw 'Login error: Unexpected issue occurred';
    }
  }
};

export const signup = async (name: string, email: string, password: string): Promise<AuthResponse> => {
  try {
    const response = await axiosInstance.post('/auth/signup', { name, email, password });
    return response.data;
  } catch (error) {
    if (error.response) {
      console.log('Server response:', error.response.data);
      throw error.response.data?.error || 'Signup failed due to server response';
    } else if (error.request) {
      throw 'Network error: Unable to connect to the server';
    } else {
      throw 'Signup error: Unexpected issue occurred';
    }
  }
};

export const googleLogin = async (credential: string): Promise<AuthResponse> => {
  try {
    const response = await axiosInstance.post('/auth/google', { credential });
    return response.data;
  } catch (error) {
    if (error.response) {
      throw error.response.data?.error || 'Google login failed due to server response';
    } else if (error.request) {
      throw 'Network error: Unable to connect to the server';
    } else {
      throw 'Google login error: Unexpected issue occurred';
    }
  }
};

export const verifyEmail = async (email: string): Promise<VerifyEmailResponse> => {
  try {
    const response = await axiosInstance.post('/email-verification/verify', { email });
    return response.data;
  } catch (error) {
    if (error.response) {
      console.log('Server response:', error.response.data);
      throw error.response.data?.error || 'Email verification failed due to server response';
    } else if (error.request) {
      throw 'Network error: Unable to connect to the server';
    } else {
      throw 'Email verification error: Unexpected issue occurred';
    }
  }
};

// Updated bulk email verification function
export const verifyBulkEmails = async (file: File): Promise<BulkEmailResponse> => {
  try {
    const formData = new FormData();
    formData.append('file', file); // Match backend's multer field name
    const response = await axiosInstance.post<BulkEmailResponse>('/email-verification/upload-csv', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data;
  } catch (error) {
    if (error.response) {
      console.log('Server response:', error.response.data);
      throw error.response.data?.error || 'Bulk email verification failed due to server response';
    } else if (error.request) {
      throw 'Network error: Unable to connect to the server';
    } else {
      throw 'Bulk email verification error: Unexpected issue occurred';
    }
  }
};


// APi service for forgot password

export const apiCall = async <T>(url: string, data: any): Promise<T> => {
  try {
    const response = await axios.post(url, data, {
      headers: { "Content-Type": "application/json" },
    });
    return response.data;
  } catch (error: any) {
    throw error.response?.data || { message: "An error occurred. Please try again later." };
  }
};