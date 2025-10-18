import { LinkIcon , PaperAirplaneIcon } from "@heroicons/react/20/solid";
import React, { useState, type JSX } from "react";

const Asisten = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  // const [resultAi ,setResuAi] = useState();

  return (
    // letak chat boot di kanan
<div
  className={`fixed bottom-4 right-4 z-40 bg-white border border-gray-300 shadow-xl 
    transition-all duration-300 overflow-hidden 
    ${isOpen ? "w-[30vw] h-[88vh] rounded-lg" : "w-16 h-16 rounded-full flex items-center justify-center bg-teal-600 text-white"}
  `}
>
  {/* Isi di dalam */}
  {!isOpen ? (
    // Mode tombol kecil
    <button
      type="button"
      onClick={() => setIsOpen(true)}
      className="w-full h-full flex items-center justify-center"
    >
      <IconsRobot className="w-6 h-6" />
    </button>
  ) : (
    // Mode panel chat
    <div className="flex flex-col h-full">
      <div className="p-2 border-b font-medium text-gray-700 flex justify-between items-center">
        Chatbot
        <button
          onClick={() => setIsOpen(false)}
          className="text-secondary hover:text-gray-700"
        >
                
          ✕
        </button>
      </div>
      <div className="flex-1 overflow-y-auto p-2 text-sm text-secondary">
        <p className="text-gray-400 italic">Mulai percakapan...</p>
      </div>
      <div className=" flex gap-2 justify-center items-center p-2 border-t w-full px-3 py-2 border rounded-md ">
        <input
          className="focus:outline-none w-full rounded-sm focus:ring focus:ring-teal-400"
          placeholder="Tanyak apa saja tentang tokomu..."
          type="text"
          name="chat"
          id="chat"
        />
      <button className="w-6 h-6 text-secondary" type="button"><LinkIcon/></button>
      <button className="w-6 h-6 text-primary" type="button"><PaperAirplaneIcon/></button>
      </div>
    </div>
  )}
</div>

  );
};

/**
 * box text untuk menampilkan Ouput dari A
 */

type ActionButton = {
  label: string;
  onClick: () => void;
  variant?: "primary" | "secondary" | "disabled";
};

type BoxTextCallbackProps = {
  title: string;
  content: string[];
  actions: ActionButton[];
};
function boxTextCallback({
  title,
  content,
  actions,
}: BoxTextCallbackProps): React.JSX.Element {
  return (
    <div className="border rounded-lg p-4 shadow bg-white w-full max-w-sm">
      {/* Title */}
      <h2 className="font-semibold text-gray-800 mb-2">{title}</h2>

      {/* Content list */}
      <ul className="text-sm text-gray-600 mb-4 space-y-1">
        {content.map((item, index) => (
          <li key={index}>• {item}</li>
        ))}
      </ul>

      {/* Actions */}
      <div className="flex gap-2 flex-wrap">
        {actions.map((action, index) => {
          const baseClass =
            "px-3 py-1 rounded text-sm font-medium transition";
          const variantClass =
            action.variant === "primary"
              ? "bg-teal-600 text-white hover:bg-teal-700"
              : action.variant === "secondary"
              ? "bg-gray-200 text-gray-700 hover:bg-gray-300"
              : "bg-gray-100 text-gray-400 cursor-not-allowed";

          return (
            <button
              key={index}
              className={`${baseClass} ${variantClass}`}
              onClick={action.onClick}
              disabled={action.variant === "disabled"}
            >
              {action.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
/**
 * table untuk ouput dari AI dengan shape 2 x 2
 * @returns component dalam bentuk table
 */
function tableCallback(data: {
  colom1: string[];
  colom2: string[];
}): React.JSX.Element {
  return (
    <div className="text-center">
      <table>
        <tbody>
          <td>
            {data.colom1.map((elm) => {
              return <tr>{elm}</tr>;
            })}
          </td>
          <td>
            {data.colom2.map((elm) => {
              return <tr>{elm}</tr>;
            })}
          </td>
        </tbody>
      </table>
    </div>
  );
}


/**
 *
 * @param param0 class
 * @returns icons robot
 */
function IconsRobot({ className = "w-6 h-6" }): JSX.Element {

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 512 512"
      className={className}>
      <circle cx="256" cy="256" r="256" fill="#0d7c7c" /> 
      <rect x="160" y="160" width="192" height="192" rx="32" fill="white" />
      <circle cx="208" cy="224" r="16" fill="#0d7c7c" />
      <circle cx="304" cy="224" r="16" fill="#0d7c7c" />
      <rect x="224" y="288" width="64" height="12" rx="6" fill="#0d7c7c" /> 
      <rect x="136" y="208" width="24" height="48" rx="8" fill="white" /> 
      <rect x="352" y="208" width="24" height="48" rx="8" fill="white" />
    </svg>
  );
}



export default Asisten;
