"use client";
import { useState } from "react"
import styles from "./page.module.css"

export default function Aboutpage({name}){
    const [count, setCount] = useState(0)
    return(
        <>
        <h1 className={styles.about}>user name: {name}</h1>
        <button onClick={()=> setCount(count + 1)}>{count}</button>
        </>
    )
}