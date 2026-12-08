export default function Formulario (props){
    return(<div>
        <input type ="text" id="query" value={props.contenido} onChange={(e) => props.setContenido(e.target.value)} placeholder="Introduce el nombre del usuario" />
        <button id="buttonsearch" onClick={() => props.callServer()}>Buscar</button>
        </div>
    )
}