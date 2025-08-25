interface KeyPadProps {
    updateEquation: (num: string) => void
}

export default function KeyPad({ updateEquation }: KeyPadProps) {
    const numbers = () => Array(10).fill(0).map((_, idx) => (<button onClick={() => updateEquation(idx.toString())}>{idx}</button>))
    const equationSigns = ["+", "-", "*", "/", "="].map((val, idx) => (<button key={idx} onClick={() => updateEquation(val)}>{val}</button>))
    return (
        <div>
            <div>{numbers()}</div>
            <div>{equationSigns}</div>
            <button onClick={() => updateEquation("clear")}>clear</button>
        </div>
    )
}
