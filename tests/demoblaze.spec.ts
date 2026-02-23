import { test, expect } from "@playwright/test";
import { request } from "http";
import { json } from "stream/consumers";


test('API with UI verification', async ({request,page}) => {   //request-API req context fixture

const response = await request.get("https://api.demoblaze.com/entries")   //

 // console.log(await response.json())   //see all the entries in json
const jsonresponse = await response.json()    //fetch specific response
//console.log(jsonresponse.Items[0])   //as we recevied response in array formate do use index to select item
console.log(jsonresponse.Items[0].title)   //gives you title

//UI verify
await page.goto("https://www.demoblaze.com/")
await expect (page.getByRole('link', { name: 'Samsung galaxy s6' })).toHaveText(jsonresponse.Items[0].title)  //await to return promise

})


