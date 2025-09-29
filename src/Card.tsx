// TailwindCards_Poppins.tsx // Usage notes: // 1) Add Poppins to your app (index.html or layout): //    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;600;700&display=swap" rel="stylesheet" /> // 2) In tailwind.config.js add: theme: { extend: { fontFamily: { poppins: ['Poppins', 'sans-serif'] }}} // 3) This component uses TailwindCSS. Drop it into any page and it will be responsive (1 column on small, 3 on md+).

import React from 'react';
import { ImNotification } from "react-icons/im";


const TailwindCards: React.FC = () => { return ( 
  <div className="">
<section className="min-h-screen flex items-start justify-center py-12 px-6 bg-gray-900"> 
<div className="w-full max-w-6xl"> {/* Cover line container */} <div className="mb-6"> <div className="rounded-2xl bg-blue-900/6 border border-white/20 p-4 backdrop-blur-sm">
 <h2 className="font-poppins font-semibold text-white text-xl md:text-2xl">Brief — what these cards cover</h2> <p className="mt-1 text-sm text-slate-400">Updates · Functioning · Plans & Fees — concise, clear, and responsive.</p> </div> </div>

{/* Cards grid */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

      {/* Card 1 - Updates */}
      <article className="flex flex-col h-full rounded-2xl bg-gradient-to-br from-slate-100 via-blue-800 to-blue-900/95 text-white shadow-lg p-6">
        <header className="mb-3">
          <span className="inline-block px-3 py-1 text-xs font-medium bg-white/10 rounded-full">Updates</span>
          <h3 className="mt-3 font-poppins font-semibold text-lg leading-tight">Latest product & platform updates</h3>
        </header>

        <p className="flex-1 text-sm leading-relaxed break-words">Concise rollouts, bugfix highlights, and small wins — wrapped in plain language so anyone can catch up fast. Expect short, actionable bullets and links to deeper notes.</p>

        <div className="mt-4">
          <a className="inline-block text-sm font-medium underline underline-offset-4" href="#">See changelog</a>
        </div>
      </article>

      {/* Card 2 - Functioning */}
      <article className=" relative flex flex-col h-full rounded-2xl  bg-transparent   shadow-md p-6  overflow-hidden">
             <video  className='absolute inset-0 w-full h-full object-cover '  autoPlay loop muted playsInline    src=" https://cdn.pixabay.com/video/2024/05/22/213042_tiny.mp4">
      </video>
        <header className="mb-3">
          <span className="inline-block px-3 py-1 text-xs font-medium bg-blue-900/6 text-blue-900 rounded-full">Functioning</span>
          <h3 className="mt-3 font-poppins font-semibold text-lg text-blue-900 leading-tight">How the system works</h3>
        </header>

        <p className="flex-1 text-sm text-slate-700 leading-relaxed break-words">A plain-language explainer of flows, triggers and expectations — ideal for teammates and curious users. Diagrams live elsewhere; this card keeps the narrative clean and digestible.</p>

        <div className="mt-4">
          <a className="text-sm font-medium text-blue-900/90" href="#">Read docs</a>
        </div>
      </article>

      {/* Card 3 - Plan & Fees */}
      <article className="flex flex-col h-full rounded-2xl bg-gradient-to-tr from-white/60 to-white/40 border border-white/6 shadow-lg p-6">
        <header className="mb-3">
          <span className="inline-block px-3 py-1 text-xs font-medium bg-blue-900/8 text-blue-900 rounded-full">Plans & Fees</span>
          <h3 className="mt-3 font-poppins font-semibold text-lg text-blue-900 leading-tight">Clear pricing & available plans</h3>
        </header>

        <div className="flex-1 text-sm text-slate-800 leading-relaxed break-words">
          <p className="mb-3">Starter: lightweight and nimble — perfect for individuals. Professional: for creators who want advanced features. Enterprise: custom scope and SLA.</p>
          <ul className="list-disc pl-5 text-sm">
            <li>Starter — ₹499 / month (billed monthly)</li>
            <li>Professional — ₹1,299 / month (billed monthly)</li>
            <li>Enterprise — contact sales for pricing</li>
          </ul>
        </div>

        <div className="mt-4">
          <a className="inline-block text-sm font-medium text-blue-900/90" href="#">Compare plans</a>
        </div>
      </article>

    </div>

     <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-9">

      {/* Card 1 - Updates */}
      <article className=" relative flex flex-col h-full rounded-2xl bg-gradient-to-br from-slate-400 to-gray-900/95 text-white shadow-lg p-6 overflow-hidden">
      <video  className='absolute inset-0 w-full h-full object-cover '  autoPlay loop muted playsInline    src=" https://cdn.pixabay.com/video/2024/03/26/205734-927672957_large.mp4">
      </video>
        <header className="mb-3">
          <span className="inline-block px-3 py-1 text-xs font-medium bg-white/10 rounded-full">Updates</span>
          <h3 className="mt-3 font-poppins font-semibold text-lg leading-tight">Latest product & platform updates</h3>
        </header>

        <p className="flex-1 text-sm leading-relaxed break-words">Concise rollouts, bugfix highlights, and small wins — wrapped in plain language so anyone can catch up fast. Expect short, actionable bullets and links to deeper notes.</p>

        <div className="mt-4">
          <a className="inline-block text-sm font-medium underline underline-offset-4" href="#">See changelog</a>
        </div>
      </article>

      {/* Card 2 - Functioning */}
      <article className=" relative flex flex-col h-full rounded-2xl bg-white border border-white/8 shadow-md p-6 overflow-hidden">
 
        <header className="mb-3">
          <span className="inline-block px-3 py-1 text-xs font-medium bg-blue-900/6 text-blue-900 rounded-full">Functioning</span>
          <h3 className="mt-3 font-poppins font-semibold text-lg text-blue-900 leading-tight">How the system works</h3>
        </header>

        <p className="flex-1 text-sm text-slate-700 leading-relaxed break-words">A plain-language explainer of flows, triggers and expectations — ideal for teammates and curious users. Diagrams live elsewhere; this card keeps the narrative clean and digestible.</p>

        <div className="mt-4">
          <a className="text-sm font-medium text-blue-900/90" href="#">Read docs</a>
        </div>
      </article>

      {/* Card 3 - Plan & Fees */}
      <article className=" relative flex flex-col h-full rounded-2xl bg-gradient-to-tr from-white/60 to-white/40 border border-white/6 shadow-lg p-6  overflow-hidden">
        <video  className='absolute inset-0 w-full h-full object-cover '  autoPlay loop muted playsInline    src=" https://cdn.pixabay.com/video/2023/10/09/184302-873170023_tiny.mp4">
      </video>
        <header className="mb-3">
          <span className="inline-block px-3 py-1 text-xs font-medium bg-blue-900/8 text-blue-900 rounded-full">Plans & Fees</span>
          <h3 className="mt-3 font-poppins font-semibold text-lg text-blue-900 leading-tight">Clear pricing & available plans</h3>
        </header>

        <div className="flex-1 text-sm text-slate-800 leading-relaxed break-words">
          <p className="mb-3">Starter: lightweight and nimble — perfect for individuals. Professional: for creators who want advanced features. Enterprise: custom scope and SLA.</p>
          <ul className="list-disc pl-5 text-sm">
            <li>Starter — ₹499 / month (billed monthly)</li>
            <li>Professional — ₹1,299 / month (billed monthly)</li>
            <li>Enterprise — contact sales for pricing</li>
          </ul>
        </div>

        <div className="mt-4">
          <a className="inline-block text-sm font-medium text-blue-900/90" href="#">Compare plans</a>
        </div>
      </article>

    </div>
  </div>

  
</section>



<div className="flex justify-center p-6">
   <p className="text-xs  font-bold mb-4 capitalize border-1 border-gray-300   border-b-2  border-b-green-500 text-white  py-5 px-7 rounded inline-flex gap-1.5 items-center">
                  {" "}
                  <span className=" text-2xl text-green-800">
                    {" "}
                    <ImNotification />{" "}
                  </span>
                  Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                  Eligendi officia qui nam sit nostrum, porro vel ipsa odit cum
                  laboriosam, voluptatibus quisquam blanditiis esse, velit debitis
                  illum iure nobis sint?
                </p>
</div>
</div>
); };

export default TailwindCards;