//Assestion-means verifying the actual result and matches the expect the result.

import {test,expect} from '@playwright/test'
test('Work to do',async ({page})=>{
await page.goto("https://rahulshettyacademy.com/AutomationPractice/")
//tohavetittle-assestion used verify the webpage title matches the expect the title.

await expect(page).toHaveTitle(/Practice Page/)

//tobevisible-to verify element in web page.

let a=page.locator('#autocomplete')
await expect(a).toBeVisible()

//tohavevalue-to verify the input field contain expected value.
 await a.fill("name")
await expect(a).toHaveValue('name')
//tobechecked-to verify the checkbox or radio button click or not.
let b=page.locator('[value="radio1"]')
await  b.click()
await expect(b).toBeChecked()

//not.tobecheck-

let c=page.locator("#checkBoxOption2")
await c.check()
await c.uncheck()
await expect(c).not.toBeChecked()

//to be hidden-
let d=page.locator('[placeholder="Hide/Show Example"]')
await d.fill("exmp")
await page.locator('#hide-textbox').click()
await expect(d).toBeHidden()


await page.waitForTimeout(2000)
}
)


test('first launch',async ({page})=>{
await page.goto("https://practice-automation.com/iframes/")


await page.waitForTimeout(2000)
}
)

//25/11/26
//tobeenabled- assetion is used to check the element enable for a user interaction.

test('second launch',async ({page})=>{
await page.goto("https://vinothqaacademy.com/demo-page-healthcare/")
let x=page.locator("#patient-name")
await x.fill("popz")
await expect(x).toBeEnabled()

//let y=page.locator("#patient-id") //id not in enable this one.
//await y.fill("123")
//await expect(y).toBeEnabled()


await page.waitForTimeout(2000)
}
)

//alert 
//click forjsalert
test('third launch launch',async ({page})=>{
await page.goto("https://the-internet.herokuapp.com/javascript_alerts")
page.once('dialog',async dialog =>{     
    await dialog.accept()                              //popup click 

})
await page.locator('[onclick="jsAlert()"]').click()

//page.on-it is a filter to perform specific alert
//syntax 
//page.once('dialog',async dialog =>{                                   //popup click 

//})

await page.waitForTimeout(2000)
}
)

//click for jsconfrim
test('fourth launch',async ({page})=>{
await page.goto("https://the-internet.herokuapp.com/javascript_alerts")
page.once('dialog',async dialog =>{     
    await dialog.accept()  

})
 await page.locator('[onclick="jsConfirm()"]').click()
await expect(page.locator('#result')).toHaveText("You clicked: Ok")



await page.waitForTimeout(2000)
}
)

//clickjsprompt
test('fourth launch',async ({page})=>{
await page.goto("https://the-internet.herokuapp.com/javascript_alerts")
page.once('dialog',async dialog =>{     
    await dialog.accept("Hi")  

})


//clickjsprompt
await page.locator('[onclick="jsPrompt()"]').click()
await expect(page.locator('#result')).toHaveText("You entered: Hi")

await page.waitForTimeout(2000)
}
)

https://demoqa.com/alerts//homework 


//dropdown

test('fifth launch',async ({page})=>{
await page.goto("https://letcode.in/dropdowns")


await page.waitForTimeout(2000)
}
)