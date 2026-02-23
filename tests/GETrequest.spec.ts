import { test, expect } from "@playwright/test";
import { request } from "node:http";


//list of all id's
test('Query parameter', async ({ request }) => {

    const getresp = await request.get('https://restful-booker.herokuapp.com/booking', {

        headers: {
            Accept: "application/json",
        }
    })
    console.log(await getresp.json())

})

//using path parameter -booking id 924
test('path parameter with id', async ({ request }) => {

    const resp2 = await request.get("/booking/924");   //addd booking id
    console.log(await resp2.json());    //json- to see the response into the json formate

})

//query parameter for firstname and lastname
test('First way by givig query parameter directly', async ({ request }) => {

    const resp2 = await request.get("/booking?firstname=John&lastname=Smith");   //addd booking id
    console.log(await resp2.json());    //json- to see the response into the json formate

})

//Search the firtname and lastname for booking id' using query parameter
test('Second way by giving parameter', async ({ request }) => {

    const resp2 = await request.get("/booking", {

        params: {
            firstname: "John",
            lastname: "Smith",
        }

    });   //addd booking id
    console.log(await resp2.json());    //json- to see the response into the json formate
    expect(resp2.status()).toBe(200);

})

///Assertions

//toBe assertions
test('toBe', async ({ request }) => {

    const resp2 = await request.get("/booking/1726");   //addd booking id
    console.log(await resp2.json());    //json- to see the response into the json formate
    expect(resp2.status()).toBe(200)    //assertion to match status code 

})

//toBeTruthy
test('assertions', async ({ request }) => {

    const resp2 = await request.get("/booking/1726");   //addd booking id
    console.log(await resp2.json());    //json- to see the response into the json formate
    expect(resp2.ok()).toBeTruthy()      //expectig OK respose should be true

})

//toMatchObject
test('toMatchObject', async ({ request }) => {

    const resp2 = await request.get("/booking/1726");   //addd booking id
    console.log(await resp2.json());    //json- to see the response into the json formate

    expect(await resp2.json()).toMatchObject({  //assertion to match the object
        firstname: 'John',
        lastname: 'Smith',
        totalprice: 111,
        depositpaid: true,
        bookingdates: { checkin: '2018-01-01', checkout: '2019-01-01' },
        additionalneeds: 'Breakfast'
    })
})

//toEqual
test('toEqual', async ({ request }) => {

    const resp2 = await request.get("/booking/1726");   //addd booking id
    console.log(await resp2.json());    //json- to see the response into the json formate

    const jsonresp = await resp2.json()
    expect(jsonresp.firstname).toEqual("Josh")   //read the firstname and verify to be equal



})
