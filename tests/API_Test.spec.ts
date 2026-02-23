import { test, expect } from "@playwright/test";
import { request } from "node:http";

//Get all Id's - using query parameter
test('Get all booking id list ', async ({ request }) => {

    const getresp = await request.get('https://restful-booker.herokuapp.com/booking', {

        headers: {
            Accept: "application/json",
        }
    })
    expect(getresp.status()).toBe(200)   //Status validation
    console.log(await getresp.json())   //convert response to json
    const resbody = await getresp.json()   //convert response to json

    const totalBookingId =  await resbody.length;  //Verify total length of id's
    console.log('Total booking id is =>', totalBookingId)  


})


test('create new booking', async ({request}) => {

const getresp = await request.post('/booking')


})