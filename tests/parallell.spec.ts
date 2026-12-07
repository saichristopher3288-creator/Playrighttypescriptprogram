//5/12/26
//parallel Execution

import {test} from '@playwright/test'

test('first launch',async ({page})=>{
await page.goto("https://www.amazon.in/")



await page.waitForTimeout(2000)
}
)




test('second launch',async ({page})=>{
await page.goto("https://www.flipkart.com/")



await page.waitForTimeout(2000)
}
)




test('third launch',async ({page})=>{
await page.goto("https://www.google.com/")



await page.waitForTimeout(2000)
}
)




test('fourth launch',async ({page})=>{
await page.goto("https://www.ajio.com")



await page.waitForTimeout(2000)
}
)
