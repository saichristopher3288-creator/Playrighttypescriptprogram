import {test} from '@playwright/test'

test('first launch',async ({page})=>{
await page.goto("https://letcode.in/")
await page.screenshot({path:'screenshot/photo.jpg',fullPage:true})


await page.waitForTimeout(2000)
}
)

test('second launch',async ({page})=>{
await page.goto("https://letcode.in/")
await page.screenshot({path:'screenshot/photo.png'})


await page.waitForTimeout(2000)
}
)


test('third launch',async ({page})=>{
await page.goto("https://letcode.in/button")
let a=page.locator('#home')
await a.screenshot({path:'screenshot/photo3.png'})

await page.waitForTimeout(2000)
}
)

//timesnap

test("fourth launch",async({page})=>{
    await page.goto("https://letcode.in/button")
    let b=Date.now()
    let c=new Date(b)
    console.log(b)
    console.log(c)
    await page.screenshot({path:'screenshot/photo5_${b}.png'})

    await page.waitForTimeout(2000)

}
)
//$ without this no date and time will show
test("fifth launch",async({page})=>{
    await page.goto("https://letcode.in/button")
    let b=Date.now()
    let c=new Date(b)
    console.log(b)
    console.log(c)
    await page.screenshot({path:'screenshot/photo6_{b}.png'})

    await page.waitForTimeout(2000)

}
)
//short cut ( playwright.config.ts-file we have to change )
test("six launch",async({page})=>{
    await page.goto("https://letcode.in/button")
   
   

    await page.waitForTimeout(2000)

}
)

