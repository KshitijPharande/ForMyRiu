export default function NetflixLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="!bg-[#141414] min-h-screen" style={{ background: "#141414" }}>
      {children}
    </div>
  );
}
