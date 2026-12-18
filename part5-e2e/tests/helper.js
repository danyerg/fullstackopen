//se factorizo para no tener que escribir el login a cada prueba
const login_with=async(page,user_name,password)=>{
    await page.goto('http://localhost:5173/login')
    await page.getByLabel('user_name').fill(user_name)
    await page.getByLabel('password').fill(password)
    await page.getByRole('button',{name:'login'}).click()
}

export {login_with}