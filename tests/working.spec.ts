import {test} from '@playwright/test'
test('Work to do',async ({page})=>{
await page.goto("https://www.flipkart.com/")
}
)

test('need to go',async({page})=>{
    await page.goto("https://web.whatsapp.com/")
    await page.waitForTimeout(2000)
}

)

test('process to work',async({page})=>{
    await page.goto("https://www.facebook.com/")
}

)

test('man in work',async ({page})=>{
    await page.goto('https://www.amazon.in/')
    await page.waitForTimeout(2000)
}

)

test('need to sleep',async({page})=>{
    await page.goto("https://claude.ai/new")
await page.waitForTimeout(2000)
}
)

test('run the file',async({page})=>{
    await page.goto("https://www.nike.in/")
    await page.waitForTimeout(3000)
}

)


test('play volleyball',async({page})=>{
    await page.goto("https://web.telegram.org/k/")
    await page.waitForTimeout(2000)
}
)


test('love to play',async({page})=>{
    await page.goto("https://www.naukri.com/mnjuser/homepage")
    await page.waitForTimeout(2000)
} 

)


test('eat to paly',async({page})=>{
    await page.goto("https://www.adidas.co.in/")
    await page.waitForTimeout(2000)
}

)

test('me to bro',async({page})=>{
await page.goto("https://www.tutorialspoint.com/selenium/practice/register.php")
await page.locator("#firstname").fill("bad") //id
await page.locator('[placeholder="First Name"]').fill("dot") // Atribute

await page.waitForTimeout(2000)
}

)

test('need to run',async({page})=>{
    await page.goto("https://www.tutorialspoint.com/selenium/practice/register.php")
    await page.locator('[placeholder*="First Name"]').fill("muru") //contain
    await page.locator('[placeholder^="lastname"]').fill("s") //standwith
    await page.locator('[placeholder$="UserName"]').fill("popz123")//endwith
    await page.locator(('[placeholder="Password"]')).fill("popz@98")//atribute
    await page.locator('[value="Register"]').click()//atribute

    await page.waitForTimeout(2000)
}

)
//class
test ('playwright',async({page})=>{
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/")
    await page.locator('.radioButton').nth(2).click()
    //Atritubute with index [] (classtype)
    await page.locator('[class="inputs"]').nth(0).fill("mad")
    await page.waitForTimeout(2000)
}

) 