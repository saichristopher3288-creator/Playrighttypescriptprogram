import {test,expect} from '@playwright/test'

test('first launch',async ({page})=>{
await page.goto("https://letcode.in/dropdowns")
//select optionby value
await page.selectOption("#fruits",'2')
//selectoptionbyusing attribute withvalue

await page.selectOption('[id="fruits"]','4')

//select option by using index 
await page.selectOption('[id="fruits"]',{index:2})

//select option using by text
await page.selectOption('[id="fruits"]',{label:"Banana"})
await page.selectOption('[id="fruits"]',{label:"Pine Apple"})

//textcontent
let a=await page.locator('#fruits option:checked').textContent()  //last select panthu varum
console.log(a)

let b=await page.locator('#fruits' ).textContent()  // pervious panna ellame varum
console.log(b)
//All text contents
let c=await page.locator('#fruits option').allTextContents()  //all fruits bottom la will show
console.log(c)
//Multiselect performed by  value
await page.selectOption('[id="superheros"]',["am","aq","ta","bw","ca"])


let d=await page.locator('#superheros option').allTextContents()
console.log(d)

//toget a specfic option select
 const selectedValue = await page.locator('#superheros').evaluate(el => Array.from(el.selectedOptions).map(opt=>opt.text));
   console.log(selectedValue);

await page.waitForTimeout(2000)
}
)