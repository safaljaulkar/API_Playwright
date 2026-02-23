import { test, expect } from "@playwright/test";
import { request } from "node:http";


//Query parameter- used to filter, search and paginated data
test('query parameter', async ({request}) => {

const response = await request.get("https://api.demoblaze.com/entries", {

params:{
cat: 'phone',
}
})   
console.log(await response.json())

})

//using path parameter -used to identify specific resource
test('path parameter with id', async ({ request }) => {

    const resp2 = await request.get ('https://restful-booker.herokuapp.com/booking/14')
    console.log(await resp2.json());    //json- to see the response into the json formate

})

