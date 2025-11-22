import Image from "next/image";
import NavBar from "@/components/NavBar";
import Hero from "@/components/Hero";
import Popularcategories from "@/components/popularcategories";
import HowItWorks from "@/components/Howitwork";
import RecentJobs from "@/components/RecentJobs";
import TrustedBy from "@/components/Trustedby";
import Footer from "@/components/footer";
export default function Home() {
  return (
  <>
  <NavBar/>
  <Hero/>
  <Popularcategories/>
  <HowItWorks/>
  <RecentJobs/>
<TrustedBy/>
<Footer/>
  </>
  );
}
