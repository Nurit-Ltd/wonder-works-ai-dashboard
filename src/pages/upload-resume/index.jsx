import { X } from "lucide-react"; // Import Lucide close icon
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import upload_resume_img from "../../assets/images/auth/resume-upload.svg";
import { LeftArrow, UploadIcon } from "../../components/ui/svgs";
import { cn } from "../../lib/utils";

const UploadResumePage = () => {
  const navigate = useNavigate();
  const [fileName, setFileName] = useState(""); // State to hold uploaded file name

  // Handle file upload
  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFileName(file.name);
    }
  };

  // Handle file removal
  const handleFileRemove = () => {
    setFileName(""); // Clear the file name
    document.getElementById("file-upload").value = ""; // Reset the input field
  };

  return (
    <div className="h-full w-full bg-alabaster">
      <div className="p-16">
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          <div className="border rounded-2xl p-3 relative flex items-center justify-center bg-white">
            <button
              onClick={() => navigate(-1)}
              className="p-3 absolute top-3 left-3 rounded-complete bg-alabaster border inline-block border-border-bon-jour"
            >
              <LeftArrow />
            </button>

            <div className="flex flex-col items-center gap-[51px] w-full xl:w-[438px] mt-12 lg:mt-0">
              <div className="text-center">
                <h2 className="text-black text-2xl font-semibold">
                  Upload your Resume
                </h2>
                <p className="text-boulder font-dm-sans text-base">
                  At WonderWorksAI, we provide simple and effective AI services
                  to help you in your professional journey.
                </p>
              </div>

              <form
                action="#"
                className="w-full space-y-6"
              >
                <div className="relative w-full">
                  {/* Hidden file input */}
                  <input
                    type="file"
                    id="file-upload"
                    className="hidden"
                    onChange={handleFileUpload}
                  />

                  {/* Label for custom styled input */}
                  <label
                    htmlFor="file-upload"
                    className={cn(
                      "block w-full cursor-pointer bg-alabaster border border-[#D7D7D7] rounded-lg p-4 text-sm font-dm-sans text-[#A1A1A1]",
                      fileName && "bg-white text-black/85"
                    )}
                  >
                    {fileName || "Upload resume"}
                  </label>

                  {/* Upload icon */}
                  {!fileName && (
                    <div className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400">
                      <UploadIcon />
                    </div>
                  )}

                  {/* Close icon when file is uploaded */}
                  {fileName && (
                    <div
                      className="absolute right-4 top-1/2 transform -translate-y-1/2 cursor-pointer text-gray-500 hover:text-gray-700"
                      onClick={handleFileRemove}
                    >
                      <X size={18} />
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-4">
                  <Link
                    to={"/fill-manually"}
                    className="w-full inline-flex justify-center bg-transparent border border-[#DEDEDE] py-3 px-8 rounded-lg"
                  >
                    Fill detail manually
                  </Link>
                  <Link
                    to={"/"}
                    type="submit"
                    className="w-full inline-flex justify-center bg-secondary-gradient hover:bg-hover-secondary-gradient text-white py-3 px-8 rounded-lg"
                  >
                    Next
                  </Link>
                </div>
              </form>
            </div>
          </div>

          <div className="h-[896px] rounded-2xl border hidden xl:block">
            <img
              className="w-full h-full object-cover rounded-2xl"
              src={upload_resume_img}
              alt="sign-up"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default UploadResumePage;
