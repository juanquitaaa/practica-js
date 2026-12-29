export default function EtiquetasTipo({ tipos }) {
  return (
    <div className="tipos">
      {tipos.map(tipo => (
        <span key={tipo} className={`tipo tipo-${tipo}`}>{tipo}</span>
      ))}
    </div>
  );
}