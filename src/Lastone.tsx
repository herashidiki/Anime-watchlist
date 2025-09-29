import { HiOutlineCheckCircle } from "react-icons/hi";
import { HiArrowRight,HiDownload } from "react-icons/hi";
import { AiOutlineTwitch,AiTwotoneBug ,AiOutlineWarning } from "react-icons/ai";
import { TiVendorMicrosoft, TiWiFi } from "react-icons/ti";

export default function LastSection() {

    const appVersions = [
  { name: "v1.0 – Alpha", year: 2015 },
  { name: "v2.0 – Beta", year: 2016 },
  { name: "v3.0 – Stable", year: 2018 },
  { name: "v4.0 – Refined", year: 2020 },
  { name: "v5.0 – Modern", year: 2022 },
  { name: "vNext – Future", year: 2025 },
    { name: "vNext – Future", year: 2025 }, 
     { name: "vNext – Future", year: 2025 }, 
      { name: "vNext – Future", year: 2025 },
        { name: "vNext – Future", year: 2025 },
          { name: "vNext – Future", year: 2025 },
            { name: "vNext – Future", year: 2025 },
];

  return (
    <section className="w-full bg-gray-900 text-white py-16 px-4 md:px-20 font-poppins">
      <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-10">
        
        {/* Left side - Points */}
        <div className="flex-2 space-y-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Watch Over Your Website</h2>
          
          <div className="flex items-start gap-4">
            <HiOutlineCheckCircle className="text-blue-500 w-10 h-10 flex-shrink-0" />
            <p className="text-lg md:text-xl">Real-time analytics and monitoring.</p>
          </div>
          
          <div className="flex items-start gap-4">
            <TiVendorMicrosoft className="text-blue-500 w-10 h-10 flex-shrink-0" />
            <p className="text-lg md:text-xl">Instant alerts for downtime or errors.</p>
          </div>
          
          <div className="flex items-start gap-4">
            <TiWiFi className="text-blue-500 w-10 h-10 flex-shrink-0" />
            <p className="text-lg md:text-xl">Easy integration with your tools.</p>
          </div>



            <div className="flex items-start gap-4">
            <AiOutlineTwitch className="text-blue-500 w-10 h-10 flex-shrink-0" />
            <p className="text-lg md:text-xl">Submit Complain related to bugs.</p>
          </div>

            <div className="flex items-start gap-4">
            <AiTwotoneBug className="text-blue-500 w-10 h-10 flex-shrink-0" />
            <p className="text-lg md:text-xl">Easy integration with your tools.</p>
          </div>

            <div className="flex items-start gap-4">
            <AiOutlineTwitch className="text-blue-500 w-10 h-10 flex-shrink-0" />
            <p className="text-lg md:text-xl">Discords server available on everyday.</p>
          </div>

            <div className="flex items-start gap-4">
            <AiOutlineWarning className="text-blue-500 w-10 h-10 flex-shrink-0" />
            <p className="text-lg md:text-xl">Use Vpn for weak connection.</p>
          </div>
        </div>

        {/* Right side - App version button */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full max-w-2xl">
      {appVersions.map((version, index) => (
        <button
          key={index}
          className="flex items-center justify-between px-5 py-4 border border-white border-opacity-50 text-white rounded-lg hover:bg-white hover:bg-opacity-10 transition-all duration-300 group"
        >
          {/* Left part: icon + text */}
          <div className="flex items-center gap-3">
            <HiDownload className="w-6 h-6 text-blue-400" />
            <span className="text-base md:text-lg">{version.name}</span>
          </div>

          {/* Right part: arrow */}
          <HiArrowRight className="w-5 h-5 text-white transition-transform duration-300 group-hover:translate-x-1" />
        </button>
      ))}
    </div>

      </div>
    </section>
  );
}