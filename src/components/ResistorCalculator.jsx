import React, { useState, useEffect } from "react";
import ResistorImage from "./ResistorImage";
import ValueDisplay from "./ValueDisplay";
import BandInput from "./BandInput";

const colorValues = {
    'negro': { sigFig: 0, multiplier: 1, tolerance: 0 },
    'cafe': { sigFig: 1, multiplier: 10, tolerance: 1 },
    'rojo': { sigFig: 2, multiplier: 100, tolerance: 2 },
    'naranja': { sigFig: 3, multiplier: 1000, tolerance: 0 },
    'amarillo': { sigFig: 4, multiplier: 10000, tolerance: 0 },
    'verde': { sigFig: 5, multiplier: 100000, tolerance: 0.5 },
    'azul': { sigFig: 6, multiplier: 1000000, tolerance: 0.25 },
    'violeta': { sigFig: 7, multiplier: 10000000, tolerance: 0.1 },
    'gris': { sigFig: 8, multiplier: 0, tolerance: 0.05 },
    'blanco': { sigFig: 9, multiplier: 0, tolerance: 0 },
    'oro': { sigFig: -1, multiplier: 0.1, tolerance: 5 },
    'plata': { sigFig: -2, multiplier: 0.01, tolerance: 10 },
    'sin color': { sigFig: 0, multiplier: 0, tolerance: 20 },
};

const bandColors = Object.keys(colorValues);

const ResistorCalculator = () => {
    const [bands, setBands] = useState({
        band1: 'cafe',
        band2: 'negro',
        band3: 'rojo',
        band4: 'oro',
    });

    const [resistance, setResistance] = useState({
        value: '1000',
        tolerance: '5%'
    });

    const HandleBandChange = (bandName, color) => {
        setBands(prevBands => ({ ...prevBands, [bandName]: color }));
    }

    useEffect(() => {
        const val1 = colorValues[bands.band1]?.sigFig || 0;
        const val2 = colorValues[bands.band2]?.sigFig || 0;
        const multiplier = colorValues[bands.band3]?.multiplier || 1;
        const tolerance = colorValues[bands.band4]?.tolerance || 0;

        const rawValue = (val1 * 10 + val2) * multiplier;

        const formattedValue = FormatResistance(rawValue);
        const formattedTolerance = tolerance !== 0 ? `±${tolerance}%` : 'N/A';

        setResistance({ value: formattedValue, tolerance: formattedTolerance });
    }, [bands]);

    const FormatResistance = (ohms) => {
        if (ohms >= 1000000) {
            return `${(ohms / 1000000).toFixed(2).replace(/\.00$/, '')} MΩ`;
        }
        if (ohms >= 1000) {
            return `${(ohms / 1000).toFixed(2).replace(/\.00$/, '')} kΩ`;
        }
        return `${ohms} Ω`;
    };

    return(
        <div className="container">
            <div className="card shadow p-4">
                <div className="row align-items-center justify-content-center">
                    <div className="col-lg-6 col-md-6 col-sm-12 col-12 mb-4">
                        <ResistorImage bands={ bands }/>
                        <ValueDisplay resistance={resistance}/>
                    </div>
                    <div className="col-lg-6 col-md-6 col-sm-12 col-12">
                        <h4 className="mb-3 text-center">
                            Selecciona los Colores de Banda
                        </h4>
                        <BandInput
                            label="1ª Banda (Cifra 1)"
                            bandName="band1"
                            selectedValue={bands.band1}
                            colors={bandColors.filter(c => colorValues[c].sigFig >= 0)}
                            onChange={HandleBandChange}
                        />
                        <BandInput 
                            label="2ª Banda (Cifra 2)" 
                            bandName="band2" 
                            selectedValue={bands.band2} 
                            colors={bandColors.filter(c => colorValues[c].sigFig >= 0)}
                            onChange={HandleBandChange}
                        />
                        <BandInput 
                            label="3ª Banda (Multiplicador)" 
                            bandName="band3" 
                            selectedValue={bands.band3} 
                            colors={bandColors.filter(c => c !== 'sin color' && colorValues[c].sigFig !== 0)}
                            onChange={HandleBandChange}
                        />
                        <BandInput 
                            label="4ª Banda (Tolerancia)" 
                            bandName="band4" 
                            selectedValue={bands.band4} 
                            colors={bandColors.filter(c => colorValues[c].tolerance > 0 || c === 'sin color')}
                            onChange={HandleBandChange}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ResistorCalculator;