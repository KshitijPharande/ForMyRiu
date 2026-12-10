import SorryJar from "@/components/SorryJar";
import Navbar from "@/components/Navbar";

export const metadata = {
  title: "Sorry Jar | For Ria 💕",
  description: "Actions speak louder than words.",
};

export default function JarPage() {
  return (
    <>
      <Navbar />
      <SorryJar />
    </>
  );
}
