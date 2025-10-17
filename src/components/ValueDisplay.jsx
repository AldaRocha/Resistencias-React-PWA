import React from "react";

const ValueDisplay = ({ resistance }) => {
    return(
        <div className="p-3 text-center border rounded bg-light">
            <h4 className="text-muted">
                Valor Calculado:
            </h4>
            <h1 className="display-4 fw-bold text-success mb-2">
                { resistance.value }
            </h1>
            <p className="lead text-primary">
                Tolerancia:
                &nbsp;
                <span className="fw-bolder">
                    { resistance.tolerance }
                </span>
            </p>
            <p className="text-small text-muted">
                Este valor se deriva de las 4 bandas seleccionadas.
            </p>
        </div>
    );
}

export default ValueDisplay;