import React, { useEffect, useState } from 'react'

type Props = {

}

export default function Counter({ }: Props) {
    const [counter, setcounter] = useState(0)

    return (
        <div>Counter</div>
        <button onClick={() => {
            let newValue = counter +1
            setcounter(newValue)
        }}></button>
        <div>[counter]</div>
    )
}