import {test,expect} from '@playwright/test';

// test('select deop down', async ({page})=>{
//     await page.goto('https://freelance-learn-automation.vercel.app/signup')
//     await page.getByPlaceholder('Name').fill('Virat Kohli')
//     await page.getByRole('textbox',{name : 'Email'}).fill('virat@gmail.com')
//     await page.getByPlaceholder('Password').fill('Password@1234')
//     await page.getByRole('checkbox',{name : 'SQL'}).check()
//     await page.getByRole('checkbox',{name :'JavaScript'}).check()
//     // const dropdwn =page.locator('#state')
//     // await dropdwn.selectOption({label : 'Goa'})
//     // await page.waitForTimeout(3000)
//     // await dropdwn.selectOption({label : 'Andhra Pradesh'})
//     await page.getByRole('combobox',{label : 'Select State'}).selectOption({index : 5})
//     await page.waitForTimeout(3000)
//     await page.getByRole('combobox',{label : 'Select State'}).selectOption({label: 'Goa'})
//     await page.locator('input[type="radio"]').nth(0).check();
//     await page.getByRole('combobox',{name : 'Hobbies'}).selectOption({index :1})

//     await expect(page.getByRole('checkbox',{name : 'SQL'})).toBeChecked()
//     await expect(page.getByRole('checkbox',{name :'JavaScript'})).toBeChecked()
//     // Assert it's enabled first, then click
// await expect(page.getByRole('button', { name: 'Sign up' })).toBeEnabled();
// await page.getByRole('button', { name: 'Sign up' }).click();
// })

// test('verify the dropdown', async ({ page }) => {
//   await page.goto('https://freelance-learn-automation.vercel.app/signup')

//   // Select country first (IMPORTANT)
//   //await page.selectOption('#country', { label: 'India' })

//   // Wait for states to populate
//   //await page.waitForSelector('#state option')

//   const allElements = await page.locator('#state option').allTextContents()

//   console.log('All options:', allElements)

//   const ddstate = allElements.some(option =>
//     option.trim().toLowerCase().includes('andhra')
//   )

//   expect(ddstate).toBeTruthy()
// })


// test('verify the dropdown', async ({ page }) => {
//   await page.goto('https://freelance-learn-automation.vercel.app/signup')

//   // ✅ Step 1: Select country (this loads states)
//   //await page.selectOption('#country', { label: 'India' })

//   // ✅ Step 2: Wait for states to appear
//   //await page.waitForSelector('#state option')

//   // ✅ Step 3: Get all options
//   const allElements = await page.locator('#state option').allTextContents()

//   console.log(allElements)

//   expect(allElements.length).toBeGreaterThan(0)

//   let ddstate = false

//   for (let i = 0; i < allElements.length; i++) {
//     let value = allElements[i] // ✅ already string

//     if (value.includes('Goa')) {
//       ddstate = true
//       break
//     }
//   }

//   console.log('ddstate:', ddstate)
//   expect(ddstate).toBeTruthy()
// })


test('verify multiple ', async ({page})=>{
  await page.goto("https://freelance-learn-automation.vercel.app/signup");
  await page.locator('#hobbies').selectOption(['Playing','Swimming'])
  await page.waitForTimeout(3000)

})
