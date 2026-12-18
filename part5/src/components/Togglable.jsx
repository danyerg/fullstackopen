import {useState,useImperativeHandle} from "react";

const Togglable=({children,buttonLabel,ref})=>{

    //mostrar y no mostrar login
    const [visible,actualizar_visible]=useState(false)

    //los componentes toggables que usen ref se cierran de forma automatica
    useImperativeHandle(ref, () => {
        return {
            toggleVisibility: () => actualizar_visible(!visible)
        }
    })

    //incicialmente muestar el boton iniciar seccion
    if(visible===false){
        return(
            <div><button onClick={()=>actualizar_visible(true)}>{buttonLabel}</button></div>
    )}

    return(
        <div>
        {children}
        <button onClick={()=>actualizar_visible(false)}>cancel</button>
        </div>
    )
}

export default Togglable