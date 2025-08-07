"use client";

import { forwardRef, useState } from "react";
import styles from "./PasswordInput.module.scss";
import { IoMdEye } from "react-icons/io";
import { IoIosEyeOff } from "react-icons/io";

interface Props extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
}

const PasswordInput = forwardRef<HTMLInputElement, Props>(({ label, error, ...rest }, ref) => {
    const [show, setShow] = useState(false);

    return (
        <div className={styles.wrapper}>
            {label && <label className={styles.label}>{label}</label>}
            <input
                ref={ref}
                type={show ? "text" : "password"}
                className={`${styles.input} ${error ? styles.error : ""}`}
                {...rest}
            />
            <button
                type="button"
                className={styles.toggle}
                onClick={() => setShow(!show)}
            >
                {show ? <IoIosEyeOff /> : <IoMdEye />}
            </button>
            {error && <span className={styles.errorText}>{error}</span>}
        </div>
    );
});

export default PasswordInput;
