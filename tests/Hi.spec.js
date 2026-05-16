import {test,expect} from '@playwright/test'

test("Learning all locator",async ({page})=>{
    await page.goto("https://wpvip.adportsgroup.com/kezadgroup/sectors-overview/")
    console.log(await page.title())
    //console.log(page.locator('meta'))
    // Get all <a> elements
const links = await page.getByText('READ MORE').all();
let i=1
for (const link of links) {
  const href = await link.getAttribute('href');
  console.log(` ${i++}  | Href: ${href}`);
}

})