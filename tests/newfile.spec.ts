//filehandling
import {test,expect} from '@playwright/test'
test('first launch',async ({page})=>{
await page.goto("https://testautomationpractice.blogspot.com/")
await page.setInputFiles("#singleFileInput","C:\\type script\\Gud Mrg.txt")
//setInputfile
//it is used to uplaoad ht efiles in playwright
//we can transfer mulitple file also by using setinput files
//Multiple files uploaded
await page.setInputFiles("#multipleFilesInput",["C:\\type script\\Hi to everyone.txt","C:\\type script\\javatype script.txt"])

await page.setInputFiles("#singleFileInput",[])//single path delete
await page.setInputFiles("#multipleFilesInput","C:\\type script\\javatype script.txt",[])//double path delete
await page.waitForTimeout(5000)
}
)

