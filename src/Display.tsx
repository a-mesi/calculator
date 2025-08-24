
interface displayProps {
    equation: string;
    answer?: string;

}

export default function Display({ equation, answer }: displayProps) {
    return (
        <div>
            <p>{equation}</p>
            <p>{answer}</p>
        </div>
    )
}