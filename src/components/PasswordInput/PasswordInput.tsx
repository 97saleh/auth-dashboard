"use client";

import { forwardRef, useState } from "react";
import styles from "./PasswordInput.module.scss";


interface Props extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
}

const PasswordInput = forwardRef<HTMLInputElement, Props>(({ label, error, ...rest }, ref) => {
  
    return (
        <div className={styles.wrapper}>
            {label && <label className={styles.label}>{label}</label>}
            <input
                ref={ref}
                type= "password"
                className={`${styles.input} ${error ? styles.error : ""}`}
                {...rest}
            /> 
            
           
         
            {error && <span className={styles.errorText}>{error}</span>}
        </div>
    );
});

export default PasswordInput;
