import {test} from '@playwright/test'

test('first launch',async ({page})=>{
await page.goto("/login")



await page.waitForTimeout(2000)
}
)