import Header from "@/components/Header";
import Scoreboard from "@/components/Scoreboard";
import Link from "next/link";

export default function Home() {
  console.log("Page rendering")
  return (
<main>
 < Header />
 < Scoreboard />
 <Link href="/rules" className="font-bold text-2xl text-indigo-500 flex pt-5">See the Rules</Link>
</main>
  );
}
