//4/12/2026
//Hook-are used to excetute come goal before and after test cases.hooks helps to avoid repeating the same setup 
//1.beforeall-once runs before all test cases
// 2.after all-once runs after all test cases
//3.before each- run before btw each test cases 
//4.after each-runs after each test cases
import { test, expect } from "@playwright/test"

test.beforeAll(async () => {
    console.log("start") //to start the server, no need to declare the page -beforeall
}
)

test.beforeEach(async ({page}) => {
 //we have to declare page in before each for launch
    await page.goto("https://www.saucedemo.com/")
    await page.waitForTimeout(2000)
}
)

test("session 1", async ({page}) => {
    await page.locator('[placeholder="Username"]').fill("standard_user")
    await page.waitForTimeout(2000)
}
)

test("session 2", async ({page}) => {
    await page.locator('#password').fill("secret_sauce")
    await page.waitForTimeout(2000)
}
)

test("session 3", async ({page}) => {
    await page.locator('#login-button').click()
    await page.waitForTimeout(2000)
}
)

test.afterEach(async ({}) => {
    console.log("test")
}
)

test.afterAll(async ({}) => {
    console.log("end")
}
)