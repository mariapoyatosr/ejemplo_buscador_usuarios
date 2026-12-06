export default function Resultados({ resultado }) {
    return (
        <div>
            <ul id="resultados">
                {resultado?.map((item) => 
                    <li key={item.id}>
                        <p>Nombre: <b>{item.first_name}</b> {item.last_name}</p>
                    </li>
            )}
            </ul>
        </div>
    );
}