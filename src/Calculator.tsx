import { useState } from 'react';
import Display from "./Display";
import KeyPad from "./KeyPad";

function computeEquation(equation: string) {
    let answer;
    const operationArr = [];
    const numberArr: number[] = [];

    //parse numbers and operators
    let currNum = "";
    for (let i = 0; i < equation.length; i++) {
        const char = equation[i]
        if ('0123456789'.includes(char)) {
            currNum += char;
        } else {
            operationArr.push(char);
            numberArr.push(Number(currNum));
            currNum = "";
        }
    }
    numberArr.push(Number(currNum));



    if (operationArr.length === 0 || numberArr.length === 1) {
        answer = numberArr[0]
        return answer;
    }

    for (const operation of operationArr) {
        switch (operation) {
            case ('+'):
                answer = numberArr[0] + numberArr[1]
                numberArr.shift()
                numberArr.shift()
                numberArr.unshift(answer)
                break;
            case ('-'):
                answer = numberArr[0] - numberArr[1]
                numberArr.shift()
                numberArr.shift()
                numberArr.unshift(answer)
                break;
            case ('*'):
                answer = numberArr[0] * numberArr[1]
                numberArr.shift()
                numberArr.shift()
                numberArr.unshift(answer)
                break;
            case ('/'):
                answer = numberArr[0] / numberArr[1]
                numberArr.shift()
                numberArr.shift()
                numberArr.unshift(answer)
                break;
        }
    }
    return answer;
}

export default function Calculator() {
    const [equation, setEquation] = useState("");
    const [answer, setAnswer] = useState("");

    const updateEquation = (input: string) => {
        setAnswer("")

        if (input === "clear") {
            setEquation("")
        } else if (input === "=") {
            const ans = String(computeEquation(equation) || 0);
            setAnswer(ans)
            setEquation("")
        } else {
            // TODO: validate input
            setEquation(equation + input)
        }
    }

    return (
        <>
            <Display equation={equation} answer={answer} />
            <KeyPad updateEquation={updateEquation} />
        </>
    )
}
