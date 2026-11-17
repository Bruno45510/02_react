import { useState } from 'react'
import styles from './Ball.module.css'

type Props = {
    title: String,
    texte: String
}

export default function Ball({ title, texte }: Props) {
    const [counter, setcounter] = useState(10);


    return (
        <div className={styles.Ball} onClick={() => {
            let newvalue = counter - 1
            setcounter(newvalue);
            console.log(counter);
        }}>
            <div className={styles.Messi}>
                {title}
            </div>
            <div>
                vs.
            </div>
            <div className={styles.Ronaldo}>
                {texte}
            </div>
            <div>Amount of {title} wins</div>
            <div>={counter}</div>
            <button onClick={() => {
                setcounter(Math.random())
            }}>make {title} lose</button>
        </div>

    )
}