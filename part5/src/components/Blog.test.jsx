import { render, screen } from '@testing-library/react'
import {MemoryRouter,Routes,Route} from 'react-router-dom'
import userEvent from '@testing-library/user-event'
import Blog_form from './Blog_form'
import Blog from './Blog'


//probar de que alguien no logeado no pueda ver botones de like y delete no
test('unauthenticated user sees blog info and likes, but not buttons',async()=>{
    const blog={
        id:'123',
        titulo:'Mi primer blog',
        author:'Josue',
        url:'http://test.com',
        likes:5,
        user:{user_name:'deep',name:'Deep'}
    }

    const blogs=[blog]

    render(
        <MemoryRouter initialEntries={['/blogs/123']}>
            <Routes>
                <Route path="/blogs/:id" element={
                    <Blog
                        blogs={blogs}
                        actualizar_likes={()=>{}}
                        eliminar_blog={()=>{}}
                        user={null}
                    />
                } />
            </Routes>
        </MemoryRouter>
    )

    //se ve el titulo y autor
    expect(screen.getByText('Mi primer blog',{exact:false})).toBeDefined()
    expect(screen.getByText('Josue',{exact:false})).toBeDefined()

    //se ven la url y los likes
    expect(screen.getByText('http://test.com',{exact:false})).toBeDefined()
    expect(screen.getByText('likes: 5',{exact:false})).toBeDefined()

    //no se ve el boton like ni delete
    expect(screen.queryByText('like')).toBeNull()
    expect(screen.queryByText('delete')).toBeNull()
})

//hacer obe click en el boton de liks
test('if like button is clicked twice, event handler is called twice',async()=>{
    const blog={
        id:'123',
        titulo:'Mi primer blog',
        author:'Josue',
        url:'http://test.com',
        likes:5,
        user:{user_name:'deep',name:'Deep'}
    }

    const blogs=[blog]
    const user={user_name:'deep'}
    const mock_handler=vi.fn()

    render(
        <MemoryRouter initialEntries={['/blogs/123']}>
            <Routes>
                <Route path="/blogs/:id" element={
                    <Blog
                        blogs={blogs}
                        actualizar_likes={mock_handler}
                        eliminar_blog={()=>{}}
                        user={user}
                    />
                } />
            </Routes>
        </MemoryRouter>
    )

    const user_seccion=userEvent.setup()
    const likes_button=screen.getByText('like')
    await user_seccion.click(likes_button)
    await user_seccion.click(likes_button)

    expect(mock_handler).toHaveBeenCalledTimes(2)
})

//un usuario logeado pueda dar like pero no pueda borrar si no es el creador
test('authenticated user who is not creator sees like button but not delete',async()=>{
    const blog={
        id:'123',
        titulo:'Mi primer blog',
        author:'Josue',
        url:'http://test.com',
        likes:5,
        user:{user_name:'deep',name:'Deep'}
    }

    const blogs=[blog]

    //usuario logueado, pero distinto al creador
    const user={user_name:'otro'}

    render(
        <MemoryRouter initialEntries={['/blogs/123']}>
            <Routes>
                <Route path="/blogs/:id" element={
                    <Blog
                        blogs={blogs}
                        actualizar_likes={()=>{}}
                        eliminar_blog={()=>{}}
                        user={user}
                    />
                } />
            </Routes>
        </MemoryRouter>
    )

    //se ve el boton like
    expect(screen.getByText('like')).toBeDefined()

    //no se ve el boton delete
    expect(screen.queryByText('delete')).toBeNull()
})


//que el creador pueda dar likes y borrar su blog
test('creator sees like button and delete button',async()=>{
    const blog={
        id:'123',
        titulo:'Mi primer blog',
        author:'Josue',
        url:'http://test.com',
        likes:5,
        user:{user_name:'deep',name:'Deep'}
    }

    const blogs=[blog]

    //usuario logueado que SI es el creador
    const user={user_name:'deep'}

    render(
        <MemoryRouter initialEntries={['/blogs/123']}>
            <Routes>
                <Route path="/blogs/:id" element={
                    <Blog
                        blogs={blogs}
                        actualizar_likes={()=>{}}
                        eliminar_blog={()=>{}}
                        user={user}
                    />
                } />
            </Routes>
        </MemoryRouter>
    )

    //se ve el boton like
    expect(screen.getByText('like')).toBeDefined()

    //tambien se ve el boton delete
    expect(screen.getByText('delete')).toBeDefined()
})

//porbrar inputs
test('<Blog_form /> calls crear_blog with correct details', async () => {

  const mock_handler=vi.fn()

  const user_seccion=userEvent.setup()

  render(<Blog_form crear_blog={mock_handler} />)

  const input_titulo=screen.getByLabelText('titulo')
  const input_author=screen.getByLabelText('author')
  const input_url=screen.getByLabelText('url')
  const boton_create=screen.getByText('create')

  await user_seccion.type(input_titulo, 'Blog de prueba')
  await user_seccion.type(input_author, 'Deep')
  await user_seccion.type(input_url, 'http://deep.com')

  await user_seccion.click(boton_create)

  expect(mock_handler).toHaveBeenCalledTimes(1)

  expect(mock_handler.mock.calls[0][0]).toEqual({
    titulo: 'Blog de prueba',
    author: 'Deep',
    url: 'http://deep.com'
  })
})