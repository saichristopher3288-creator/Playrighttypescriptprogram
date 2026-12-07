//videos

import {test} from '@playwright/test'

test('first launch',async ({page})=>{
await page.goto("https://letcode.in/button")
await page.locator('#home').click()

//gobackward-current page to first page

await page.goBack()
await page.waitForTimeout(2000)

//goforward- first page to current page
await page.goForward()
await page.waitForTimeout(2000)

//relode-
await page.reload()

await page.waitForTimeout(2000)

//video:'retain-on-failure'

await page.locator('home').click() //wrong one 
}
)