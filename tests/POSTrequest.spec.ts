import { test, expect } from "@playwright/test";


//post method
test('create new booking', async ({ request }) => {

    const getresp = await request.post('/booking', {

        data: {
            "firstname": "Tom",
            "lastname": "Jerry",
            "totalprice": 111,
            "depositpaid": true,
            "bookingdates": {
                "checkin": "2018-01-01",
                "checkout": "2019-01-01"
            },
            "additionalneeds": "Breakfast"
        }

    })
    const respjson = await getresp.json()
    console.log(respjson)

    //Assertions
    expect(getresp.status()).toBe(200)
    expect(getresp.statusText()).toBe('OK')
    expect(getresp.ok()).toBeTruthy()

    expect(respjson.booking).toMatchObject({
        firstname: 'Tom',
        lastname: 'Jerry',
        totalprice: 111,
        depositpaid: true,
        bookingdates: { checkin: '2018-01-01', checkout: '2019-01-01' },
        additionalneeds: 'Breakfast'
    })

    expect(respjson.booking.additionalneeds).toEqual('Breakfast');


})