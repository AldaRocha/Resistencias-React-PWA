import React from "react";

const getColorCode = (colorName) => {
    switch(colorName) {
        case 'negro': return '#000000';
        case 'cafe': return '#964B00';
        case 'rojo': return '#FF0000';
        case 'naranja': return '#FFA500';
        case 'amarillo': return '#FFFF00';
        case 'verde': return '#008000';
        case 'azul': return '#0000FF';
        case 'violeta': return '#EE82EE';
        case 'gris': return '#808080';
        case 'blanco': return '#FFFFFF';
        case 'oro': return '#FFD700';
        case 'plata': return '#C0C0C0';
        case 'sin color': return 'transparent';
        default: return 'lightgray';
    }
};

const ResistorImage = ({ bands }) => {
    const color1 = getColorCode(bands.band1);
    const color2 = getColorCode(bands.band2);
    const color3 = getColorCode(bands.band3);
    const color4 = getColorCode(bands.band4);

    return(
        <div className="resistor-image-container text-center">
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                <div className="resistor-line">

                </div>
                <div className="resistor-body">
                    <div className="resistor-band" style={{ backgroundColor: color1 }}>

                    </div>
                    <div className="resistor-band" style={{ backgroundColor: color2 }}>

                    </div>
                    <div className="resistor-band" style={{ backgroundColor: color3 }}>

                    </div>
                    <div className="resistor-band tolerance-band" style={{ backgroundColor: color4 }}>

                    </div>
                </div>
                <div className="resistor-line">

                </div>
            </div>
            <p className="mt-2 text-muted">
                Representación de la Resistencia
            </p>
        </div>
    );
}

export default ResistorImage;