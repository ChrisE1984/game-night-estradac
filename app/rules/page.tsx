import Link from "next/link"

const Rules = () =>{
    return (
        <main>
            <h1 className="text-6xl border rounded-2xl bg-indigo-500/30 flex justify-center">Rules for Click Wars</h1>
            <p className="text-3xl font-bold flex mt-5 ml-0">1. The First Rule of Click Wars is You Do Not Talk About Click Wars</p>
            <p className="text-3xl font-bold flex m-2 ml-0">2. All Your Base Are Belong To Us</p>
            <p className="text-3xl font-bold flex m-2 ml-0">3. Tutant Meenage Needle Teetles </p>
            <Link href="/" className="text-xl font-bold flex pt-10">Back to the Game</Link>
        </main>
        
    )
}
export default Rules