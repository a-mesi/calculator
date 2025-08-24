export default function KeyPad() {
    const numbers = () => Array(10).fill(0).map((_, idx) => (<button>{idx}</button>))
    const equationSigns = ["+", "-", "*", "/", "="].map((val, idx) => (<button id={idx.toString()}>{val}</button>))
    return (
        <div>
            <div>{numbers()}</div>
            <div>{equationSigns}</div>
            <button>clear</button>
        </div>
    )
}
