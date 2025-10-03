import Image from "next/image";

export default function Home() {
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen bg-[#0B0B0A] p-8 pb-20 gap-16 sm:p-20">

      <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
        <Image
          className = "object-contain"
          src="/retroPC4.svg"
          alt="Next.js logo"
          fill
          priority
        />
        <div className="absolute left-[35%] top-[27%] w-[29%] h-[50%] overflow-y-auto rounded-[12px] bg-[#f3f3f0]/90 p-6">
          {/* your scrollable content */}
        </div>
      </main>
    </div>
    // <div className="relative w-full max-w-[720px] aspect-[570/466]">
    //   <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
    //     <Image
    //       src="/retroPC4.svg"
    //       alt="Retro PC"
    //       fill
    //       priority
    //       className="pointer-events-none select-none"
    //     />
    //     <div className="absolute left-[22%] top-[16%] w-[58%] h-[50%] overflow-y-auto rounded-[12px] bg-[#f3f3f0]/90 p-6">
    //       {/* your scrollable content */}
    //     </div>
    //   </main>
    // </div>

  );
}
