
import {test,expect} from '@playwright/test'
//frame method (name)
test('first launch',async ({page})=>{
await page.goto("https://letcode.in/frame")
//frame-to get a frame by usig name and url.
let a= page.frame({name:"firstFr"})
await a.locator('[placeholder="Enter name"]').fill("pop")


await page.waitForTimeout(2000)
}
)
//frame method (url)
test('second launch',async ({page})=>{
await page.goto("https://letcode.in/frame")
let b= page.frame({ url: '**/frameui' });
await b.locator('[placeholder="Enter email"]').fill("s")



await page.waitForTimeout(2000)
}
)

//content frame

test('third launch',async ({page})=>{
await page.goto("https://letcode.in/frame")
let c= page.locator('#firstFr')
let d=c.contentFrame()
//await d.locator('[placeholder="Enter email"]').fill("murugan")
//await d.getByPlaceholder("Enter name").fill("s")

await page.waitForTimeout(2000)
}
)

test('fourth launch',async ({page})=>{
await page.goto("https://letcode.in/frame")
let e= page.locator('[title="First Frame"]')
let f=e.contentFrame()
//await f.getByPlaceholder("Enter name").fill("ssd")
await f.locator('[placeholder="Enter email"]').fill("sai")

await page.waitForTimeout(2000)
}
)

//frame locator
test('fifth launch',async ({page})=>{
await page.goto("https://letcode.in/frame")
let g= page.frameLocator('[src="/frameui"]') //first frame
await g.locator('[placeholder="Enter email"]').fill("sai popz")

let h= g.frameLocator('[src="/innerframe"]')//second frame
await h.getByPlaceholder("Enter email").fill("sai@123gmail") //secondframe

await page.waitForTimeout(2000)
}
)



