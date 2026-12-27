import {expect} from '@playwright/test';

export const API = process.env.API_URL;


export async function getToken(request){

   const logindetails = {username : process.env.RB_USER, password : process.env.RB_PASSWORD };
   const response = await request.post(API + '/auth' , { data: logindetails} );
   expect(response.status()).toBe(200);
   const responseBody= await response.json();
   expect(responseBody).toHaveProperty('token');
   return responseBody.token;

}

export async function createBooking(request, booking){

   const response=await request.post(API+'/booking', {data:booking});
   expect(response.status()).toBe(200);
   const body = await response.json();
   console.log(body);
   expect(body).toHaveProperty('bookingid')
   return body.bookingid;

}