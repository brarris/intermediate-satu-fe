import { useState } from "react";

const AccordionArrow = ({ title, children }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="bg-[#181A1C] flex flex-col gap-3">
      <button
        className="w-full flex items-center justify-between text-left font-medium text-white"
        onClick={() => setOpen((v) => !v)}
      >
        {title}
        <img
          src="/assets/svg/arrow-right.svg"
          alt="an right arrow"
          className={`transition ${open ? "rotate-90" : ""}`}
        />
      </button>
      <div
        className="overflow-hidden transition-[max-height] duration-300"
        style={{ maxHeight: open ? 500 : 0 }}
      >
        <div className="flex flex-col">{children}</div>
      </div>
    </div>
  );
};

export default AccordionArrow;
