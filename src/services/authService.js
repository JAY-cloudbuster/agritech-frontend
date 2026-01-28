import api from './api';

export const authService = {
  [cite_start]// Mocking registration for local testing without backend [cite: 5, 8]
  register: (data) => {
    console.log("Mock Register:", data);
    return new Promise((resolve) => setTimeout(() => resolve({ data: { message: "Success" } }), 800));
  },
  [cite_start]// Mocking login for local testing [cite: 9, 12]
  login: (data) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          data: {
            token: "mock-jwt-token",
            user: { phone: data.phone, role: data.phone.startsWith('1') ? 'BUYER' : 'FARMER' }
          }
        });
      }, 800);
    });
  }
};