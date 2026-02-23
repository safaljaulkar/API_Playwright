import { test, request } from "@playwright/test";

let reqContext2  //define variable

//Before to pass the base url and use this request context to perform any http method
test.beforeAll("Before all the test", async () => {
  const reqContext2 = await request.newContext({
    baseURL: 'https://restful-booker.herokuapp.com',
    extraHTTPHeaders:{
      Accept: "application/json"
    }
  })
})


//Directly pass the base url
test('API testing practice 1', async ({ request }) => {

  const resp1 = await request.get('https://restful-booker.herokuapp.com/booking',{
    headers: {
      Accept: "application/json"     //key value pair
    }
  });
  console.log(await resp1.json())    //json- to see the response into the json formate
})


//Pass the base url using newContext inside the test
test('API testing practice 2', async () => {
  const reqContext = await request.newContext({
    baseURL: 'https://restful-booker.herokuapp.com',
    extraHTTPHeaders:{
      Accept: "application/json"   //this header will be aplicable for all of the req within this test
    }
  });
  const resp1 = await reqContext.get('/booking');
  console.log(await resp1.json())    //json- to see the response into the json formate

});


//pass the base url using the before all 
test('API testing practice 4', async ({ request }) => {

  const resp1 = await request.get('/booking');
  console.log(await resp1.json())    //json- to see the response into the json formate

})

//Booking - GetBooking -resonse of booking id

test('API testing practice 5', async ({ request }) => {

  const resp2 = await request.get("/booking/137");   //addd booking id
  console.log(await resp2.json());    //json- to see the response into the json formate

})
