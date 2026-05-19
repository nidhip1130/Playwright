import {test, expect} from "@playwright/test"
import organisation from "../testData/organisation.json"
import { LoginPage } from "../pageobjectmodel/loginpage"
import utils, { getOrgName } from "../utils/utils"


 test("Organization", async({page})=>{
//  // ! reading data from the json
//     await page.goto(organisation.url)
//     await page.locator('//input[@name="user_name"]').fill(organisation.username)
//     await page.locator('//input[@name="user_password"]').fill(organisation.password)
//     await page.locator('#submitButton').click()
//     await page.locator('//a[text()="Organizations"]')[1].click()
//     await page.locator('//img[@title="Create Organization..."]').click()
//     await page.locator('//input[@name="accountname"]').fill(organisation.orgName)
//     await page.locator('//input[@class="crmbutton small save"]').click()
//     await page.waitForTimeout(5000)
//     expect(page.locator('#dtlview_Organization Name')).toHaveText(orgName)
//     await page.locator('img[src="user"]').hover()
// })


//utils use
//  await page.goto(organisation.url)
//     await page.locator('//input[@name="user_name"]').fill(organisation.username)
//     await page.locator('//input[@name="user_password"]').fill(organisation.password)
//     await page.locator('#submitButton').click()
//     await page.locator('(//a[text()="Organizations"])[1]').click()
//     await page.locator('//img[@title="Create Organization..."]').click()
//     await page.locator('//input[@name="accountname"]').fill(orgName)
//     await page.locator('//input[@class="crmbutton small save"]').click()
//   await page.waitForTimeout(5000)
// })



// ! reading the data from json and importing the utility

const orgName = getOrgName(organisation.orgName)

const loginPage = new LoginPage(page)

await page.goto(organisation.url)
await loginPage.login(organisation.username, organisation.password)
await page.locator('(//a[text()="Organizations"])[1]').click()
await page.locator('//img[@title="Create Organization..."]').click()
//let orgName = 'Aady' + Date.now();
await page.locator('//input[@name="accountname"]').fill(orgName)
await page.locator('//input[@class="crmbutton small save"]').click()
await page.waitForTimeout(5000)
await expect(page.locator('#dtlview_Organization\\ Name')).toHaveText(orgName)
await page.locator('img[src*="user"]').hover();
await page.locator('text=Sign Out').click();
 })