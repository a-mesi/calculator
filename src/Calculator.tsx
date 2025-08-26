import { useState } from 'react';
import Display from "./Display";
import KeyPad from "./KeyPad";
import { operators } from "./constants";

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

    const handleInput = (input: string) => {
        const equationLength = equation.length;
        // new equation
        if (equationLength === 0) {
            if ('0123456789'.includes(input)) {
                setEquation(input)
                setAnswer("")
            } else if (answer !== "") {
                setEquation(answer + input)
                setAnswer("")
            }
            return;
        }

        const lastInputChar = equation[equationLength - 1];
        // rewrite double equation input
        if (operators.includes(input) && operators.includes(lastInputChar)) {
            setEquation(equation.slice(0, -1) + input)
            return;
        } else {
            setEquation(equation + input)
        }
    }

    const updateEquation = (input: string) => {
        if (input === "clear") {
            setEquation("")
            setAnswer("")
        } else if (input === "=") {
            const ans = String(computeEquation(equation) || 0);
            setAnswer(ans)
            setEquation("")
        } else {
            handleInput(input);
        }
    }

    return (
        <>
            <Display equation={equation} answer={answer} />
            <KeyPad updateEquation={updateEquation} />
        </>
    )
}
