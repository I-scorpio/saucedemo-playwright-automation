import * as dotenv from 'dotenv';

dotenv.config();

export const credentials = {
  username: process.env.USERNAME || '',
  password: process.env.PASSWORD || ''
};

export const testUser = {
  firstName: process.env.FIRST_NAME || '',
  lastName: process.env.LAST_NAME || '',
  postalCode: process.env.POSTAL_CODE || ''
};

export const testData = {
  productName: 'Sauce Labs Backpack'
};