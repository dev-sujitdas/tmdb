import React from 'react';

const Dropdown = ({ options = [], change, filter }) => {
  return (        
        <div className="min-w-32 bg-zinc-700 text-end p-1 rounded-xl">
          <select
            defaultValue=""
            name="dropdown"
            id="dropdown"
            onChange={change}
            className="w-full bg-zinc-700 text-zinc-200 p-1 rounded-md outline-none cursor-pointer"
          >

            <option value="" disabled>
              {filter || "Filter"}
            </option>

            {options.map((opt, index) => (
              <option key={index} value={opt}>
                {opt.toUpperCase()}
              </option>
            ))}
          </select>
        </div>         
  );
};

export default Dropdown;
