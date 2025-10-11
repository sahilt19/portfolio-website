import Image from "next/image";


export default function Home() {
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-start justify-items-center min-h-screen bg-white p-8 pb-20 gap-16 sm:p-20">
      <main className="row-start-2 flex flex-col w-full justify-center items-center gap-12">
        <section className="max-w-3xl text-center space-y-5">
          <h1 className="text-5xl font-bold text-gray-900">Sahil Thakare</h1>
          <p className="text-black text-lg">
            Junior Honrs. student studying CS and Math at Cincy
          </p>
        </section>
        
        <section className="max-w-3xl w-full text-center space-y-5">
          <h2 className="text-2xl font-semibold text-gray-900">Currently:</h2>
          <div className="space-y-3 text-black text-center text-lg">
            <p>- Building <span className="font-semibold">Aer </span>, your secretary that lives on your devices, anticipating you requests before you ask </p>
          </div>
          <div className="space-y-3 text-black text-left text-lg">
            <p> - Training and Fine-Tuning LLM's in my free time </p>
          </div>
          <div className="space-y-3 text-black text-left text-lg">
            <p>- Data Analysis Intern at UCincy's Housing Ops</p>
          </div>
          
        </section>



        <section className="max-w-3xl text-center space-y-5">
          <h2 className="text-2xl font-semibold text-gray-900">In the past:</h2>

          <div className="space-y-3 text-left">
            <div className="flex justify-between gap-20 text-black text-lg">
              <span>TA for Computer Systems CS 2011 @ UCincy</span>
              <span className="text-gray-600">Jan 2025 – Apr 2025</span>
            </div>
            <div className="flex justify-between gap-20 text-black text-lg">
              <span>Wheel speed sensor software upgrades @ Bendix CVS</span>
              <span className="text-gray-600">May 2024 – July 2024</span>
            </div>
            <div className="flex justify-between gap-20 text-black text-lg">
              <span>Internal software tools @ Bendix CVS</span>
              <span className="text-gray-600">Aug 2023 – Dec 2023</span>
            </div>
            <div className="flex justify-between gap-20 text-black text-lg">
              <span>Honors Research: automate data collection @ Eng. Ed dept.</span>
              <span className="text-gray-600">May 2023 – Jul 2023</span>
            </div>
            <div className="flex justify-between gap-20 text-black text-lg">
              <span>TA for Physics 2 @ Ucincy</span>
              <span className="text-gray-600">Jan 2023 – Apr 2023</span>
            </div>
          </div>
        </section>

        <section className="max-w-3xl text-center space-y-5">
          <h2 className="text-2xl font-semibold text-gray-900">Pet projects:</h2>

        </section>
      </main>
    </div>
  );
}


