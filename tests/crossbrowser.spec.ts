5/12/26
// 
import {test} from '@playwright/test'

test('first launch',async ({page})=>{
await page.goto("https://www.amazon.in/")



await page.waitForTimeout(2000)
}
)