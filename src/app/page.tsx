import Image from "next/image";


export default function Home() {
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-start justify-items-center min-h-screen bg-white p-4 pb-20 gap-8 sm:p-10">
      <main className="row-start-2 flex flex-col w-full justify-center items-center gap-12">
        <header className="w-full max-w-3xl flex flex-wrap items-center justify-center gap-4 text-lg text-gray-900">
          <a
            href="https://github.com/sahilt19"
            className="hover:text-gray-600 transition-colors underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/sahil-thakare-a86456206/"
            className="hover:text-gray-600 transition-colors underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>

          <a
            href="https://x.com/SahilTh03752955"
            className="hover:text-gray-600 transition-colors underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            X
          </a>

          <a
            href="/Sahil_Thakare_Resume.pdf"
            className="hover:text-gray-600 transition-colors underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            Resume
          </a>

        </header>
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
            <p> - Training and Fine-Tuning LLM's at  <a href = "https://jiangtianyu.com/lab/index.html" className="underline hover:text-gray-600 transition-colors">CincyNLP Lab</a> </p>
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
              <span>Wheel speed sensor software @ Bendix CVS</span>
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

        <section className="max-w-3xl  w-full space-y-5">
          <h2 className="text-2xl font-semibold text-gray-900 text-center">Pet projects:</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
              <p className='font-semibold text-black text-lg'>
                <a
                href="https://github.com/sahilt19/Skilluminati"
                className="text-black hover:text-black-600 hover:underline transition-colors"
                target="_blank"
                rel="noopener noreferrer"
                >
                Skilluminati
                </a>
              </p>
              <p className="text-black text-lg">
                AI-powered skill enabler, allowing users to reach their goals, see market prospects, upskilling resources. Won MakeUC Hackathon 2024
              </p>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
              <p className='font-semibold text-black text-lg'>
                <a
                href="https://github.com/sahilt19/FinCare"
                className="text-black hover:text-black-600 hover:underline transition-colors"
                target="_blank"
                rel="noopener noreferrer"
                >
                FinCare
                </a>
              </p>
              <p className="text-black text-lg">
                Online platform guiding at-risk renters towards stability. Won Flywheel Social Impact Hackathon 2024
              </p>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
              <p className='font-semibold text-black text-lg'>
                <a
                href="https://github.com/sahilt19/PaveTheWay"
                className="text-black hover:text-black-600 hover:underline transition-colors"
                target="_blank"
                rel="noopener noreferrer"
                >
                StreetSmart
                </a>
              </p>
              <p className="text-black text-lg">
                ML (YOLOv8) model identifying Potholes and road cracks from street images. Won PaveTehWay Hackathon 2025. Partnering with City of Cincinnati for a pilot program.
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}


