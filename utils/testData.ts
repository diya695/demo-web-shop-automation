export interface NewUser {
  firstName: string; lastName: string; email: string; password: string;
}

export function uniqueUser(): NewUser {
  const stamp = `${Date.now()}${Math.floor(Math.random() * 1000)}`;
  return {
    firstName: 'Moriom',
    lastName: 'Tester',
    email: `qa.user.${stamp}@example.com`,
    password: 'Test@12345',
  };
}

export const invalidUser = { email: 'no.such.user@example.com', password: 'WrongPass@123' };

export const billingAddress = {
  country: 'Bangladesh',
  city: 'Dhaka',
  address1: '123 Test Street',
  zip: '1207',
  phone: '01700000000',
};
