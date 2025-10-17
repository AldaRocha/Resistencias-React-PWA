import React from "react";

const BandInput = ({ label, bandName, selectedValue, colors, onChange }) => {
    const formatLabel = (text) => text.charAt(0).toUpperCase() + text.slice(1);

    return(
        <div className="mb-3">
            <label htmlFor={ bandName } className="form-label fw-bold">
                { label }:
            </label>
            <select className="form-select form-select-lg band-select" id={ bandName } value={ selectedValue } onChange={ (e) => onChange(bandName, e.target.value) }>
                {
                    colors.map(color => (
                        <option key={ color } value={ color }>
                            { formatLabel(color) }
                        </option>
                    ))
                }
            </select>
        </div>
    );
}

export default BandInput;