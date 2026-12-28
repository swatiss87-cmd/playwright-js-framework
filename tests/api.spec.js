import {test, expect} from '@playwright/test';
import {API, createBooking, getToken} from '../utils/apiHelpers.js';

test.use({extraHTTPHeaders : { Accept : 'application/json'},
          storageState :{cookies : [], origins: []}}
)


const mybooking = {firstname : 'Swati', 
                     lastname:'Tester' , 
                     totalprice: 5000, 
                     depositpaid : true,
                     bookingdates : { checkin : '2026-12-20' , checkout : '2026-12-22'},
                     additionalneeds : 'breakfast' };

test.describe('Booking API', {tag:'@api'},()=>{

    let token ;

    test.beforeAll(async ({request})=>{
     token = await test.step('get token', ()=>  getToken(request));
    });

    test('get all bookings', async({request})=>{
    const response = await request.get(API +'/booking');
    expect(response.status()).toBe(200);
    const responseBody = await response.json();
    console.log("number of bookings:" + responseBody.length);
    expect(responseBody.length).toBeGreaterThan(0);
    expect(responseBody[0]).toHaveProperty('bookingid');

    });

    test('create and read back', async ({request})=>
    {
      const id = await test.step('create a booking', ()=> createBooking(request, mybooking));
      const response = await request.get(API + '/booking/' + id);
    expect(response.status()).toBe(200);
    const respBody = await response.json();
    expect(respBody.lastname).toBe("Tester");
    console.log(respBody.lastname)
    });

    test('update with token', async({request})=>{
  
     const id =await test.step('get booking id', ()=> createBooking(request, mybooking));
 
     const response = await request.put(API +'/booking/'+ id,
                                  {headers: { cookie : 'token='+ token},
                                   data: {...mybooking,firstname : 'Sattu'}});
     expect(response.status()).toBe(200);
     const responseBody=await response.json();
     expect(responseBody.firstname).toBe('Sattu');
     console.log(responseBody)
    });

    test('delete', async({request})=>{
 
        const id = await test.step('create booking',()=>createBooking(request, mybooking));
      
        const response = await request.delete(API+'/booking/'+id , { headers : {cookie : "token="+ token}});
        expect(response.status()).toBe(201);
        const removed = await request.get(API + '/booking/'+ id);
        expect(removed.status()).toBe(404);
    });
    
    test('negative test- id does not exist', async({request})=>{
        const wrongId='99999999'
         const response = await request.get(API + '/booking/'+ wrongId);
         expect(response.status()).toBe(404);
    });

    test('negative test - PUT without token', async({request})=>{
   
        const id = await test.step('create booking',()=>createBooking(request, mybooking));
        const response = await request.put(API + '/booking/' + id, { data : {...mybooking,depositpaid : false}});
        expect(response.status()).toBe(403);  // Standard says 401 Unauthorized; this API returns 403. Logged as defect.  
    });

    test('negative test : wrong password', async({request})=>{
      
        const response = await request.post(API +'/auth', {data : {username : process.env.RB_USER, password : '555555'}});
        expect(response.status()).toBe(200);
        const responseBody =await  response.json();
        expect(responseBody).not.toHaveProperty('token');
        expect(responseBody.reason).toBe('Bad credentials'); // Standard says 401 for bad credentials; this API returns 200 with
            // { reason: 'Bad credentials' } and no token. Logged as defect.
    });

});




    
    /*negative tests: GET /booking/999999999 → 404 · PUT without token → 403 · 
    /auth with a wrong password → 200 but body has no token (expect(body).not.toHaveProperty('token'))

      Use test.step(...) inside tests 3 and 4 so the repor*/