import Image from "next/image";
import Nav from "./component/nav";
import Slider from './component/slider';
import Hero from "./component/hero";
import Wwer from "./component/wwer";
import Founder from "./component/founder";
import Ourservice from "./component/ourservice";
import Patnership from "./component/patnership";
import Coreteam from "./component/coreteam";
import Stats from "./component/stats";
import College from "./component/college";
import Footer from "./component/footer";
import WallOfLove from "./component/walloflove";



export default function Home() {
  return (
    <div className="bg-white">
<Nav/>
<Hero/>
<Wwer/>
<Founder/>
<Ourservice/>
<Patnership/>
<Coreteam/>
<Stats/>
<College/>
<WallOfLove/>
<Footer/>
    </div>
  );
}
