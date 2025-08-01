import { Star } from "@/components/atoms/star";
import Link from "next/link";

export default function Home() {
  return (
    <div>
      <h1>Luis Carlos Hernández López</h1>
      <div className="home__content-links">
        <Link href='/aboutme'>aboutme</Link>
        <br />
        <Link href='/projects'>projects</Link>
        <br />
      
        <Link href='/skills'>skills</Link>
      </div>
      <Star left={12} top={123}/>
    </div>
  );
}
