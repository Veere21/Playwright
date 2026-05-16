const {test,expect}=require('@playwright/test')
test("my first test", async function({page}){
    expect(100).toBe(100)
})
test.skip("my second test", async function({page}){
    expect(100).toBe(101)
})
test("my third test", async function({page}){
    expect(2.0).toBe(2.0)
})
test("my fourth test", async function ({page}) {
    expect("veerendra prasad pilla").toContain("pilla")    
    expect(true).toBeTruthy()
})
test("my fifth test", async function ({page}) {
    expect(false).toBeFalsy()   
})
test.skip("my sixth test", async function ({page}) {
    expect(("veerendra prasad pilla").toContain("pilla")).toBeFalsy   
})