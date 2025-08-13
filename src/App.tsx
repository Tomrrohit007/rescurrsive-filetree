import { useState } from "react";
import { FaFile, FaFolder } from "react-icons/fa";
import { IoIosArrowForward } from "react-icons/io";

type Folder = {
  type: "folder" | "file";
  name: string;
  folder?: Folder[];
};

const folder: Folder[] = [
  {
    type: "folder",
    name: "Home",
    folder: [
      {
        type: "folder",
        name: "src",
        folder: [
          {
            type: "folder",
            name: "components",
            folder: [
              {
                type: "file",
                name: "Header.jsx",
              },
              {
                type: "file",
                name: "Footer.jsx",
              },
            ],
          },
          {
            type: "folder",
            name: "lib",
            folder: [
              {
                type: "file",
                name: "api.js",
              },
              {
                type: "file",
                name: "utils.js",
              },
            ],
          },
          {
            type: "file",
            name: "index.js",
          },
          {
            type: "file",
            name: "App.jsx",
          },
        ],
      },
      {
        type: "folder",
        name: "public",
        folder: [
          {
            type: "file",
            name: "favicon.ico",
          },
          {
            type: "file",
            name: "logo.png",
          },
        ],
      },
      {
        type: "folder",
        name: "tests",
        folder: [
          {
            type: "file",
            name: "app.test.js",
          },
        ],
      },
      {
        type: "file",
        name: "package.json",
      },
      {
        type: "file",
        name: "README.md",
      },
      {
        type: "file",
        name: ".gitignore",
      },
    ],
  },
];

function App() {
  return (
    <div className="p-8 max-w-sm mx-auto">
      <ul className="">
        {folder.map((folder) => (
          <SystemFile folder={folder} key={folder.name} />
        ))}
      </ul>
    </div>
  );
}

function SystemFile({ folder }: { folder: Folder }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <li className="my-1.5" key={folder.name}>
      <span className="flex items-center gap-1.5">
        {folder?.folder && (
          <button onClick={() => setIsOpen(!isOpen)} className="cursor-pointer">
            <IoIosArrowForward
              className={`size-4 text-gray-500 transition-transform ${isOpen ? "rotate-90" : ""}`}
            />
          </button>
        )}
        {folder.type === "folder" ? (
          <FaFolder className="mx-1" />
        ) : (
          <FaFile className="mx-1" />
        )}
        {folder.name}
      </span>

      {isOpen && (
        <ul className="pl-6">
          {folder?.folder?.map((folder) => (
            <SystemFile folder={folder} key={folder.name} />
          ))}
        </ul>
      )}
    </li>
  );
}

export default App;
