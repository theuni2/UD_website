import React from "react";
import Nav from "../component/nav";
import Footer from "../component/footer";
import Hero from "../component/profilebuilding/hero";
import Div from "../component/profilebuilding/div";
import Passionproject from "../component/profilebuilding/cards";
import Patnership from "../component/patnership";
import Programs from "../component/profilebuilding/programs";
import Divsecond from "../component/profilebuilding/divsecond";
import Process from "../component/profilebuilding/process";

export default function Page() {
  return (
    <div>
      <Nav />
      <Hero />
      <Div/>
      <Passionproject/>
      {/* <Programs/> */}
      <Process/>
      <Divsecond/>
      <Patnership/>
      <Footer />
    </div>
  );
}
