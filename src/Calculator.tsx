import Display from "./Display";
import KeyPad from "./Keypad";

export default function Calculator() {
    return (
        <>
            <Display equation="" answer="" />
            <KeyPad />
        </>
    )
}