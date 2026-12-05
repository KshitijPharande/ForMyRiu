import SorryJar from "@/components/SorryJar";
import Navbar from "@/components/Navbar";
import IeltsLock from "@/components/IeltsLock";

export const metadata = {
  title: "Surprise #2 | For Ria 💕",
  description: "Something special waiting for after your IELTS exam.",
};

export default function JarPage() {
  return (
    <>
      <Navbar />
      <IeltsLock showBackButton>
        <SorryJar />
      </IeltsLock>
    </>
  );
}
