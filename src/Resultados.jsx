export default function Resultados({ resultado }) {
    return (
        <div>
            <ul id="resultados">
                {resultado?.map((item) => 
                    <li key={item.id}>
                        <p>Nombre: <b>{item.firstName}</b> {item.lastName}</p>
                        <p>Email: {item.email}</p>
                        <p><img src={item.image} alt={"Imagen del usuario:"+ item.firstName} /></p>
                    </li>
            )}
            </ul>
        </div>
    );
}