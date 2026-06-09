import React, { useState } from "react";
import { FiSettings, FiCode, FiSmartphone, FiCloud, FiZap, FiShield } from "react-icons/fi";
import { MdAutoFixHigh } from "react-icons/md";
import { SlCheck } from "react-icons/sl";
import HeadingSection from "../../components/HeadingSection";

const tools = [
  { icon: FiSettings, title: "Customizable Settings", description: "Easily configure tools to fit your project requirements perfectly.", color: "bg-violet-50 text-violet-600" },
  { icon: FiCode, title: "Developer-Friendly", description: "Optimized for developers with clean and efficient code architecture.", color: "bg-blue-50 text-blue-600" },
  { icon: FiSmartphone, title: "Responsive Design", description: "Build interfaces that look great on any device and screen size.", color: "bg-pink-50 text-pink-600" },
  { icon: FiCloud, title: "Cloud Integration", description: "Seamlessly connect with cloud services for maximum productivity.", color: "bg-emerald-50 text-emerald-600" },
  { icon: FiZap, title: "Fast Performance", description: "Optimized for blazing speed and efficiency at every level.", color: "bg-amber-50 text-amber-600" },
  { icon: MdAutoFixHigh, title: "Clean & Scalable Code", description: "Well-structured codebase that is easy to maintain and scale.", color: "bg-indigo-50 text-indigo-600" },
  { icon: FiShield, title: "Smart Configuration", description: "Flexible and intelligent settings system for full customization.", color: "bg-teal-50 text-teal-600" },
  { icon: SlCheck, title: "High Compatibility", description: "Runs smoothly on all devices, browsers, and screen resolutions.", color: "bg-rose-50 text-rose-600" },
]

const ToolsSection = () => {
  const [visibleTools, setVisibleTools] = useState(4);

  return (
    <div className="section-container">
      <HeadingSection heading="All-in-One Solution for Your Projects" subheading="The tools you need" description="Everything you need to build, launch, and scale — all in one place." />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
        {tools.slice(0, visibleTools).map((tool, index) => (
          <div
            key={index}
            className="group flex flex-col p-6 bg-white border border-gray-100 rounded-2xl hover:shadow-lg hover:shadow-gray-50 hover:-translate-y-0.5 transition-all duration-300"
          >
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${tool.color} mb-4 group-hover:scale-110 transition-transform`}>
              <tool.icon className="text-xl" />
            </div>
            <h3 className="text-sm font-bold text-gray-900 mb-2">{tool.title}</h3>
            <p className="text-xs text-gray-500 leading-relaxed">{tool.description}</p>
          </div>
        ))}
      </div>

      {visibleTools < tools.length && (
        <div className="text-center">
          <button onClick={() => setVisibleTools(prev => prev + 4)} className="btn-outline-custom text-sm py-2.5 inline-flex items-center gap-2">
            Show more tools
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
};

export default ToolsSection;
