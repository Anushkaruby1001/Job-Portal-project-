import React, { useEffect, useState } from "react";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Label } from "./ui/label";
import { useDispatch, useSelector } from "react-redux";
import { setSearchedQuery } from "@/redux/jobSlice";

const filterData = [
  {
    type: "Location",
    options: ["Delhi NCR", "Bangalore", "Hyderabad", "Pune", "Mumbai"],
  },
  {
    type: "Industry",
    options: ["Frontend Developer", "Backend Developer", "FullStack Developer"],
  },
  {
    type: "Salary",
    options: ["0-40k", "42-1lakh", "1lakh to 5lakh"],
  },
];

const FilterCard = () => {
  const dispatch = useDispatch();
  const currentQuery = useSelector((store) => store.job.searchedQuery); // ✅ read from store
  const [selectedValue, setSelectedValue] = useState(currentQuery || ""); // ✅ sync with store

  const changeHandler = (value) => {
    setSelectedValue(value);
  };

  useEffect(() => {
    if (selectedValue && selectedValue !== currentQuery) {
      dispatch(setSearchedQuery(selectedValue)); // ✅ only dispatch if changed
    }
  }, [selectedValue, currentQuery, dispatch]);

  return (
    <div className="w-full bg-white p-3 rounded-md">
      <h1 className="font-bold text-lg">Filter Jobs</h1>
      <hr className="mt-3" />

      <RadioGroup value={selectedValue} onValueChange={changeHandler}>
        {filterData.map((section, sectionIdx) => (
          <div key={sectionIdx} className="my-4">
            <h2 className="font-semibold text-md">{section.type}</h2>
            {section.options.map((option, optionIdx) => {
              const optionId = `${section.type}-${optionIdx}`;
              return (
                <div key={optionId} className="flex items-center space-x-2 my-2">
                  <RadioGroupItem value={option} id={optionId} />
                  <Label htmlFor={optionId}>{option}</Label>
                </div>
              );
            })}
          </div>
        ))}
      </RadioGroup>
    </div>
  );
};

export default FilterCard;
