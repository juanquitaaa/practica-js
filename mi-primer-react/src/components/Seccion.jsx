export default function Seccion({titulo, children}){
    return (
        <section>
            <h2>{titulo}</h2>
            {children}
        </section>
    );
}