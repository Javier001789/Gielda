function KartaOgloszenia(props) {
    return (
        <div className="card p-3 mt-3">

            {props.ogloszenie.sprzedane ? (
                <span className="badge bg-danger">Sprzedane</span>
            ) : (
                <span className="badge bg-success">Dostępny</span>
            )
            
            }

            <h3>{props.ogloszenie.tytul}</h3>

            <p>Przedmiot: {props.ogloszenie.przedmiot}</p>

            <p>Klasa: {props.ogloszenie.klasa}</p>

            <p>Cena: {props.ogloszenie.cena}</p>

            <p>Stan: {props.ogloszenie.stan}</p>

            
        </div>
    );
}

export default KartaOgloszenia;