import React from "react";

export default function Checkbox({ label, isChecked, onChange }) {
   
    return (
        <>
            <label htmlFor={label}>
                <input type="checkbox" id={label} checked={isChecked}  />
                <span className="checkbox-wrapper-check"></span>
                <span className="checkbox-wrapper-txt">{label}</span>
            </label>
        </>
    )
}