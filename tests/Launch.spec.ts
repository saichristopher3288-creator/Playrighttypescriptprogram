import {test} from '@playwright/test'
test('launch the file',async ({page})=>{
    await page.goto("https://www.netflix.com/in/")
    //page page is an object that represent single browser tab 
    //goto is an navigation method in playwright used to open url in the browser
    await page.waitForTimeout(2000)
}
)

test('need to work',async({page})=>{
    await page.goto("https://www.youtube.com/")
     await page.waitForTimeout(2000)
}

)

