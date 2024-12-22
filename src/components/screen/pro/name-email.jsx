import { useState } from "react";
import { CheckGreenIcon } from "../../ui/svgs";

const NameAndEmail = () => {
  const [name, setName] = useState("James Harden");
  const [email, setEmail] = useState("Jamesh@gmail.com");
  const isEmailValid = email.includes("@");

  return (
    <div className="w-full p-6 bg-white border rounded-2xl space-y-7">
      {/* Name Input */}
      <div className="flex items-center justify-between gap-2">
        <p className="text-base font-semibold text-cod-gray font-dm-sans">
          File Name
        </p>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-[529px] h-[49px] px-3 py-4 border border-alto bg-white rounded-lg text-sm font-medium font-dm-sans outline-none flex items-center"
        />
      </div>

      {/* Email Input */}
      <div className="flex items-center justify-between gap-2">
        <p className="text-base font-semibold text-cod-gray font-dm-sans">
          Email
        </p>
        <div className="w-[529px] h-[49px] px-3 py-4 border border-alto bg-white rounded-lg flex items-center justify-between">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-[85%] text-sm font-medium font-dm-sans outline-none flex items-center"
            required
          />
          {isEmailValid && <CheckGreenIcon />}
        </div>
      </div>
    </div>
  );
};

export default NameAndEmail;
