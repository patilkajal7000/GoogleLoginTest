// src/api/mockApi.ts
export const mockApi = {
  sendOtp: async (contact: string) => {
    console.log(`Sending OTP to: ${contact}`);
    await delay(1000);
    const otp = '123456'; // fixed for simulation
    return { success: true, otp };
  },

  verifyOtp: async (contact: string, otp: string) => {
    await delay(1000);
    if (otp === '123456') {
      return {
        success: true,
        token: 'token123',
        user: { name: 'Kajal Patil',email: 'patilkajal7000@gmail.com', contact },
      };
    } else {
      throw new Error('Invalid OTP');
    }
  },

 
};

const delay = (ms: number) => new Promise(res => setTimeout(res, ms));