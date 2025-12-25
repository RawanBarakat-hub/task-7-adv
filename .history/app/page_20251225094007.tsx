"use client"
import Hero from "./components/Hero/Hero";
import MainHome from "./components/MainHome/MainHome";

export default function Home() {
  return (
    <>
      <Hero className="home" title="Enjoy in the best way!" description="Enjoy our services for your trip anytime"
      show={true}/>
      <MainHome/>
    </>
  );
}
