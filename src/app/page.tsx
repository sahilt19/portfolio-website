import Image from "next/image";

// export default function Home() {
//   return (
//     <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen bg-[#0B0B0A] p-8 pb-20 gap-16 sm:p-20">

//       <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
//         <Image
//           className = "pointer-events-none select-none"
//           src="/retroPC4.svg"
//           alt="Next.js logo"
//           fill
//           priority
//         />
//         <div className="absolute left-[35%] top-[27%] w-[29%] h-[50%] overflow-y-auto rounded-[12px] bg-[#f3f3f0]/90 p-6">
//           {/* your scrollable content */}
//         </div>
//       </main>
//     </div>
//     // <div className="relative w-full max-w-[720px] aspect-[570/466]">
//     //   <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
//     //     <Image
//     //       src="/retroPC4.svg"
//     //       alt="Retro PC"
//     //       fill
//     //       priority
//     //       className="pointer-events-none select-none"
//     //     />
//     //     <div className="absolute left-[22%] top-[16%] w-[58%] h-[50%] overflow-y-auto rounded-[12px] bg-[#f3f3f0]/90 p-6">
//     //       {/* your scrollable content */}
//     //     </div>
//     //   </main>
//     // </div>

//   );
// }
export default function Home() {
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen bg-white p-8 pb-20 gap-16 sm:p-20">
      <main className="row-start-2 flex w-full justify-center">
        <div className="relative w-[min(90vw,900px)]">
          {/* keeps 570×466 ratio */}
          <div className="pb-[81.75%]" />

          <Image
            src="/retroPC4.svg"
            alt="Retro PC"
            fill
            priority
            className="absolute inset-0 object-contain pointer-events-none select-none"
          />

          <div className="absolute left-[23%] top-[27%] w-[52%] h-[49%] overflow-y-auto rounded-[12px] bg-[#f3f3f0]/90 p-6">
            {/* scrollable content */}
          </div>
        </div>
      </main>
    </div>
  );
}


