import React, { useState } from "react";
import { Button } from "./ui/button";
import { Search } from "lucide-react";
import { useDispatch } from "react-redux";
import { setSearchedQuery } from "@/redux/jobSlice";
import { useNavigate } from "react-router-dom";

const HeroSection = () => {
  const [query, setQuery] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const searchJobHandler = () => {
    if (!query.trim()) return; // prevent empty searches
    dispatch(setSearchedQuery(query.trim()));
    navigate("/browse");
  };

  return (
    <div
      id="hero-section"
      className="text-center bg-gray-50 py-10 scroll-mt-16" // scroll-mt-16 prevents navbar overlap
    >
      <div className="flex flex-col gap-5 mt-2 mb-8">
        <span className="px-4 py-2 rounded-full bg-gray-100 text-[#F83002] font-medium w-fit mx-auto">
          No.1 Job Hunt Website
        </span>

        <h1 className="text-4xl md:text-5xl font-bold leading-tight">
          Search, Apply & <br /> Get Your{" "}
          <span className="text-[#6A38C2]">Dream Developer Job</span>
        </h1>

        <p className="text-gray-600 max-w-2xl mx-auto text-sm md:text-base">
          Find the best opportunities in software development, programming, and
          tech. Whether you’re a fresher or an experienced coder, land the role
          that matches your skills and passion.
        </p>

        {/* Search bar */}
        <div className="flex w-[85%] sm:w-[60%] md:w-[40%] shadow-md border border-gray-200 rounded-full overflow-hidden items-center mx-auto mt-3">
          <input
            type="text"
            placeholder="Find your dream job (e.g. React, Python, Fullstack)"
            aria-label="Search Jobs"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && searchJobHandler()}
            className="outline-none border-none flex-1 px-3 py-2 text-sm md:text-base"
          />
          <Button
            onClick={searchJobHandler}
            className="bg-[#6A38C2] hover:bg-[#402279] rounded-none rounded-r-full px-5"
          >
            <Search className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
