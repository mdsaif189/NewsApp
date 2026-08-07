import React from "react";

export default function NewsItem(props) {
  const defaultImg =
    "https://images.unsplash.com/photo-1504711434969-e33886168f5c?q=80&w=1000&auto=format&fit=crop";

  return (
    <div className="w-full h-full">
      {/* Light background card */}
      <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-indigo-500/10 transition-all duration-300 transform hover:-translate-y-2 flex flex-col h-full group">
        {/* News Image Area */}
        <div className="relative overflow-hidden h-52 w-full bg-gray-100 flex-shrink-0">
          <img
            src={props.pic ? props.pic : defaultImg}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            alt={props.title || "News thumbnail"}
          />
        </div>

        {/* Card Body */}
        <div className="p-5 flex flex-col flex-grow">
          {/* Title */}
          <h5 className="font-bold text-slate-900 text-sm md:text-base leading-snug line-clamp-3 mb-3 text-justify">
            {props.title}
          </h5>

          {/* Source and Date Badge */}
          <div className="flex justify-between items-center bg-indigo-50 text-indigo-900 px-3 py-1.5 rounded-lg mb-3 text-[0.7rem] md:text-xs font-medium border border-indigo-100 flex-shrink-0">
            <span className="font-bold truncate max-w-[55%] text-indigo-700">
              {props.source}
            </span>
            <span className="opacity-80">
              {new Date(props.date).toLocaleDateString()}
            </span>
          </div>

          {/* Description with Scrollable Area & HIDDEN Scrollbar */}
          <div className="mb-4 flex-grow">
            <div className="h-32 overflow-y-auto pr-1 text-gray-600 text-xs md:text-sm text-justify leading-relaxed [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
              {props.description
                ? props.description
                : "No description available for this news article. Click below to read the full story on the official source."}
            </div>
          </div>

          {/* Read Full Article Button with active scale 85 */}
          <a
            href={props.url}
            target="_blank"
            rel="noreferrer"
            className="mt-auto block w-full text-center py-2.5 px-4 rounded-xl font-bold text-sm bg-gradient-to-r from-lime-500 to-emerald-500 hover:from-lime-400 hover:to-emerald-400 text-slate-950 shadow-md transition-all duration-300 transform hover:scale-[1.03] active:scale-[0.85] hover:shadow-lime-500/30"
          >
            Read Full Article
          </a>
        </div>
      </div>
    </div>
  );
}
