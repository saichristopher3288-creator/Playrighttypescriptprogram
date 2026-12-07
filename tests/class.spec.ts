import {test} from '@playwright/test'

test('new work to do',async ({page})=>{
await page.goto("https://www.tutorialspoint.com/selenium/practice/selenium_automation_practice.php")
await page.waitForTimeout(3000)
}

)

test('launch the work',async({page})=>{
    await page.goto("https://www.tutorialspoint.com/selenium/practice/selenium_automation_practice.php")
await page.locator("#name").fill("murugan")

await page.waitForTimeout(2000)
}
)
//ID only

 test('need to prepare',async({page})=>{
    await page.goto("https://www.tutorialspoint.com/selenium/practice/selenium_automation_practice.php")
    await page.locator("#name").fill("popz")
    await page.locator("#email").fill("popz123@gmail.com")
    await page.locator("#mobile").fill("1234567891")
    await page.locator("#subjects").fill("playwright")
    await page.locator("#picture").fill("medavakkam")   //current adress
    await page.waitForTimeout(2000)
 }

 )

 test('love to do',async({page})=>{
    await page.goto("https://www.tutorialspoint.com/selenium/practice/selenium_automation_practice.php")
    await page.locator("#name").fill("popz")
    await page.locator("#email").fill("popz123@gmail.com")
    await page.locator("#mobile").fill("1234567891")
    await page.locator("#subjects").fill("playwright")

   // Artibute and value
    await page.locator('[name="gender"]').click()

  await page.locator('[placeholder="Currend Address"]').fill("4/208,E-21.Medavakkam")

    await page.waitForTimeout(2000)
    
 }

 )

 test('work to do',async({page})=>{
    await page.goto("https://www.tutorialspoint.com/selenium/practice/login.php")
  
   await page.locator("#email").fill("murugan")
   await page.locator("#password").fill("popz123")

    await page.waitForTimeout(2000)
 }

 )

 //contain - *symbol

 test('auto testing',async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")
    await page.locator('[placeholder*="Enter Na"]').fill("launch")
    await page.locator('[placeholder*="Enter EMa"]').fill("popz@123@gmail.com")
    await page.waitForTimeout(2000)
    //Startwith^
    await page.locator('[maxlength^="10"]').fill("123456678")
    await page.locator('[id^="textar"]').fill("medavakkam")

 await page.waitForTimeout(2000)
 //End with $
await page.locator('[value$="sunday"]').click()
 await page.waitForTimeout(2000)
    }

 )

 //class .

 test('work',async({page})=>{
  await page.goto("https://testautomationpractice.blogspot.com/")
    await page.locator('.form-control').nth(0).fill("popx")          //1-0
    await page.locator('.form-check-input').nth(1).click()        //2-1
    await page.waitForTimeout(2000)
 }

 )
//Atritubute with index [] (classtype)
test('work as labour',async({page})=>{
  await page.goto("https://testautomationpractice.blogspot.com/")
  await page.locator('[class="form-check-input"]').nth(0).click()
  //2-female
  //1-Male
await page.locator('[class="form-check-input"]').nth(7).click()
await page.waitForTimeout(2000)

 }

 )


//text
//syntax 
//await page.locator('tagname:has-text( "text")').click()

test('as labour',async({page})=>{
  await page.goto("https://rahulshettyacademy.com/AutomationPractice/")
await page.locator('button:has-text( "Home")').click()

                

  await page.waitForTimeout(2000)

 }

 )

//combining selector 
//syntax Tagname,Atribute,atribute.
 
test('locator 8',async({page})=>{
  await page.goto("https://testautomationpractice.blogspot.com/")
await page.locator('textarea.form-control#textarea').fill("murugan")

//1st and last selection.
await page.locator('[type="checkbox"]').nth(6).click()


//parent and child
//syntax 
//parenttag childtag

await page.locator('span input').first().fill("selenium")
await page.locator('span input').last().click()
//sibiling-symbol(+)
await page.locator('input+label:has-text("Female")').click()

  await page.waitForTimeout(2000)
   }

 )

//get by Place holder
 test('Work for me',async({page})=>{
  await page.goto("https://www.tutorialspoint.com/selenium/practice/selenium_automation_practice.php")
await page.getByPlaceholder("First Name").fill("popz")
await page.getByPlaceholder("name@example.com").fill("popz@gmail.com")

//Get by role
await page.getByRole("checkbox").nth(0).click() 
///await page.pause()    
await page.getByRole("radio").nth(0).click()    
//get by text        
await page.getByText("Subjects").fill("dot")
//get by Label
  await page.getByLabel("Name").fill("medavakkam") 
  await page.getByLabel("Email").fill("saipopz@gmail")
  //method-2 has text
  //await page.locator('text=/Mobile(10 Digits):/').fill("123456") -hold 
  await page.waitForTimeout(2000)

 }

 )

 https://demoqa.com/text-box  - home workpage


//X path -//symbol
//syntax
//tagname[@attribute='value']
test('Work for you',async({page})=>{
  await page.goto("https://the-internet.herokuapp.com/login")
  await page.locator("//input[@name='username']").fill("popzmurugan")
  await page.locator("//input[@type='password']").fill("popz@123")
await page.locator("//button[@type='submit']").click()

 await page.waitForTimeout(2000)
}

 )

 //xpath with index
 //synatx
//(//tagname[@attribute='value'])[index]
 test('work for selinium',async ({page})=>{
await page.goto("https://www.tutorialspoint.com/selenium/practice/register.php")
await page.locator("//input[@type='text'])[1]").fill("muru")

await page.waitForTimeout(2000)



}

 )


//shotcut withoutusing locator
 test('index',async ({page})=>{
await page.goto("https://www.tutorialspoint.com/selenium/practice/login.php")
await page.fill('#email','murugan@gmail.com')
await page.click()
await page.waitForTimeout(2000)
}

 )

 //variable declaration

test('last Locator',async ({page})=>{
await page.goto("https://rahulshettyacademy.com/AutomationPractice/")
let a=await page.locator('[placeholder="Type to Select Countries"]')
a.fill("india")
let b=await page.locator('[value="radio1"]')
b.click()
let c=await page.locator('[type="checkbox"]')
c.nth(1).click()
//await c.nth(2).click()
//check insted of click
await page.locator('[type="checkbox"]').nth(2).check()
await page.locator('[type="checkbox"]').nth(2).check()

//two times click it will uncheck and two times it will not uncheck (study in notes)
await page.locator('[type="checkbox"]').nth(2).check()
//await page.pause()
await page.locator('[type="checkbox"]').nth(2).check()



await page.waitForTimeout(2000)
}

 )

test('finised type',async ({page})=>{
await page.goto("https://rahulshettyacademy.com/AutomationPractice/")
//get by text
//get buy role
let d=await page.getByText('Open Tab')
d.click()
//let f=await page.getByRole('radio')
//f.nth(0).click()

await page.waitForTimeout(2000)

}
)

//tag name
test('finised the type',async ({page})=>{
await page.goto("https://rahulshettyacademy.com/AutomationPractice/")
let x=await page.locator('input')
x.nth(2).click()
await page.waitForTimeout(2000)

}
)

//loacators full class ended.
//Thank you.




