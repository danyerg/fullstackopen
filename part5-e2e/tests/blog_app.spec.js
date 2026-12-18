const {test,describe,expect,beforeEach}= require('@playwright/test')
const {login_with}=require('./helper')

describe('blog app',()=>{

    //reinicica la base de datos cuaca ves que se hace un test en (api/testing)
    beforeEach(async({page,request})=>{

        //limpia la base de datos
        await request.post('http://localhost:3003/api/testing/reset')
        await request.post('http://localhost:3003/api/users',{
            data:{
                user_name:'deep_login',
                name:'Deep Test',
                password_hash:'salainen'
            }
        })
    })

    //page es la pagina o body html 
    test('front page can be opened',async({page})=>{
    await page.goto('http://localhost:5173')
    await expect(page.getByText('lista de blogs')).toBeVisible()
})

    //verificar que alla seccion iniciada
    test('user can log in',async({page})=>{
        await login_with(page,'deep_login','salainen')
        await expect(page.getByRole('button',{name:'logout'})).toBeVisible()
    })


    test('login fails with wrong password',async({page})=>{
    await login_with(page,'deep_login','salado')
    await expect(page.getByText('Usuario o contraseña incorrectos')).toBeVisible()
    await expect(page.getByRole('button',{name:'logout'})).not.toBeVisible()
})

    test('a new blog can be created',async({page})=>{
    await login_with(page,'deep_login','salainen')
    await page.getByRole('link',{name:'create new'}).click()
    await page.getByLabel('titulo').fill('nuevo blog')
    await page.getByLabel('author').fill('marcus')
    await page.getByLabel('url').fill('http://nose')
    await page.getByRole('button',{name:'create'}).click()
    await expect(page.getByText('nuevo blog - marcus')).toBeVisible()
})

    test('a blog can be liked',async ({page}) => {
    await login_with(page,'deep_login','salainen')
    await page.getByRole('link',{name:'create new'}).click()
    await page.getByLabel('titulo').fill('blog para like')
    await page.getByLabel('author').fill('marcus')
    await page.getByLabel('url').fill('http://like')
    await page.getByRole('button',{name:'create'}).click()
    await page.getByRole('link',{name:'blog para like - marcus'}).click()
    await page.getByRole('button',{name:'like'}).click()
    await expect(page.getByText('likes: 1')).toBeVisible()
})

    test('the creator can delete a blog',async({page})=>{
    await login_with(page,'deep_login','salainen')
    await page.getByRole('link',{name:'create new'}).click()
    await page.getByLabel('titulo').fill('blog a borrar')
    await page.getByLabel('author').fill('marcus')
    await page.getByLabel('url').fill('http://borrar')
    await page.getByRole('button',{name:'create'}).click()
    await page.getByRole('link',{name:'blog a borrar - marcus'}).click()
    page.on('dialog',async dialog=>{
        await dialog.accept()
    })
    await page.getByRole('button',{name:'delete'}).click()
    await expect(page.getByRole('link',{name:'blog a borrar - marcus'})).not.toBeVisible()
})

    test('only creator can see delete button',async({page,request})=>{
    await request.post('http://localhost:3003/api/users',{
        data:{
            user_name:'deep_intruso',
            name:'Deep intruso',
            password_hash:'salainen'
        }
    })
    await login_with(page,'deep_login','salainen')
    await page.getByRole('link',{name:'create new'}).click()
    await page.getByLabel('titulo').fill('blockdeep')
    await page.getByLabel('author').fill('deep_creador')
    await page.getByLabel('url').fill('http://nose')
    await page.getByRole('button',{name:'create'}).click()
    await page.getByRole('link',{name:'blockdeep - deep_creador'}).click()
    await page.getByRole('button',{name:'logout'}).click()
    await login_with(page,'deep_intruso','salainen')
    await page.getByRole('link',{name:'blockdeep - deep_creador'}).click()
    await expect(page.getByRole('button',{name:'delete'})).not.toBeVisible()
})

})

