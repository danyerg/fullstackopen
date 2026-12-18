//vista para la url de blogs (link)

import { Link } from 'react-router-dom'

const Blog_list=({blogs})=>{
    return(
        <div>
            <h3>lista de blogs</h3>
            <div>
                 {[...blogs].sort((a, b) => b.likes - a.likes).map(buscar =>
                    <div key={buscar.id}>
                        <Link to={`/blogs/${buscar.id}`}>
                            {buscar.titulo} - {buscar.author}
                        </Link>
                    </div>
                 )}
            </div>
        </div>
    )
}
export default Blog_list