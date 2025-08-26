import { operators } from "./constants";

interface KeyPadProps {
    updateEquation: (num: string) => void
}

export default function KeyPad({ updateEquation }: KeyPadProps) {
    const numbers = () => Array(10).fill(0).map((_, idx) => (<button onClick={() => updateEquation(idx.toString())}>{idx}</button>))
    const operatorBts = operators.map((val, idx) => (<button key={idx} onClick={() => updateEquation(val)}>{val}</button>))
    return (
        <div>
            <div>{numbers()}</div>
            <div>{operatorBts}</div>
            <button onClick={() => updateEquation("clear")}>clear</button>
        </div>
    )
}
