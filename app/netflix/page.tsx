import Navbar from "@/components/Navbar";
import IeltsLock from "@/components/IeltsLock";

export const metadata = {
  title: "Surprise #3 | For Ria 💕",
  description: "Something special waiting for after your IELTS exam.",
};

export default function Netflix() {
  return (
    <>
      <Navbar />
      <IeltsLock variant="dark" showBackButton>
        <div className="min-h-screen bg-[#141414] flex flex-col items-center justify-center p-12 text-white">
          <h1 className="text-6xl font-black text-[#E50914] tracking-wider mb-4">SURPRISE #3</h1>
          <p className="text-white/50 text-lg">Waiting to be unlocked</p>
        </div>
      </IeltsLock>
    </>
  );
}
