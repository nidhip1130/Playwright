import { test, expect } from '@playwright/test';
import contactsmodule from "../../testData/contactsmodule.json"
import {selectDropdown, util} from "../../utils/utils"

// test('contact in Vtiger', async ({page})=>{

//     await page.goto('https://your-vtiger-url.com');
//   await page.locator('//input[@name="user_name"]').fill(organisation.username)
//     await page.locator('//input[@name="user_password"]').fill(organisation.password)
//     await page.locator('#submitButton').click()

// await page.locator('//a[@href="index.php?module=Contacts&action=index"]').click()
//     await page.locator('//img[@alt="Create Contact..."]').click()
//     await page.locator('[name="salutationtype"]').selectOption('Ms.')
//     await page.locator('[name="firstname"]').fill(ContentVisibfirstname)
//     await page.locator('[name="lastname"]').fill(lastname)
//     await page.locator('[class="crmButton small save"]').click()

//     await page.locator('//src="themes/softed/images/user.PNG"]').click()
//     await page.locator('//a[@alttext()="Sign Out"]').click()
// })

// test("Contacts", async({page})=>{
//     await page.locator("//input[@name='user_name']").fill(contact.username)
//     await page.locator("//input[@name='user_password']").fill(contact.password)
//     await page.locator("#submitButton").click()
//     await page.locator("//a[text()='Contacts']").click()
//     await page.getByTitle("Create Contact...").click()
//     await page.locator("//select[@name='salutationtype']").click()
//     await page.locator("//select[@name='salutationtype']").selectOption({value:contact.salutationtype})
//     // let firstName = "marie"
//     // let lastname = "john"
//     await page.locator("//input[@name='firstname']").fill(contact.firstname);
//     await page.locator("//input[@name='lastname']").fill(contact.lastname);
//     await page.locator("//input[@class='crmButton small save']").click()
//     await page.waitForTimeout(5000)
//     await expect(page.locator("#dtlview_First Name")).toHaveText(contact.firstname);
//     await expect(page.locator("#dtlview_Last Name")).toHaveText(contact.lastname);
//     await page.locator("img[src='themes/images/user']").hover();
//     await page.locator("text=Sign Out").click();
// })



test("contacts module", async ({page}) => {

    const firstName = contactsModule.firstName + Date.now();
    const lastName = contactsModule.lastName;

    await page.goto(contactsModule.url)
    await page.locator('//input[@name="user_name"]').fill(contactsModule.username)
    await page.locator('//input[@name="user_password"]').fill(contactsModule.password)
    await page.locator('#submitButton').click()

    await page.locator('//td[@class="tabUnSelected"]//a[text()="Contacts"]').click()
    await page.locator('//img[@alt="Create Contact..."]').click()

    await page.locator('select[name="salutationtype"]').selectOption("Ms.")
    await page.locator('//input[@name="firstname"]').fill(firstName)
    await page.locator('//input[@name="lastname"]').fill(lastName)

    await page.locator('//input[@class="crmbutton small save"]').click()

    await page.waitForSelector('text=Contact Information')
    const actualFirstName = await page.locator('//span[@id="dtlview_First Name"]').textContent();
    const actualLastName = await page.locator('//span[@id="dtlview_Last Name"]').textContent();

    await expect(actualFirstName).toContain(firstName);
    await expect(actualLastName).toContain(lastName);
})
