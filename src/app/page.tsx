// // "use client";

// // import { useState } from "react";
// // import CodeEditor from "@/components/CodeEditor";
// // import DiagramViewer from "@/components/DiagramViewer";

// // export default function Home() {
// //   const [code, setCode] = useState(`class Book {
// // public:
// //     int id;
// //     void issue();
// // };`);

// //   const [diagram, setDiagram] = useState("");

// //   const generate = async () => {
// //     const res = await fetch("/api/generate", {
// //       method: "POST",
// //       headers: {
// //         "Content-Type": "application/json",
// //       },
// //       body: JSON.stringify({ code }),
// //     });

// //     const data = await res.json();
// //     setDiagram(data.diagram);
// //   };

// //   return (
// //     <div style={{ padding: "20px" }}>
// //       <h1>UML Generator</h1>

// //       <CodeEditor value={code} onChange={(val: string) => setCode(val)} />

// //       <button onClick={generate} style={{ marginTop: "10px" }}>
// //         Generate UML
// //       </button>

// //       <DiagramViewer chart={diagram} />
// //     </div>
// //   );
// // }
// "use client";

// import { useState } from "react";
// import CodeEditor from "@/components/CodeEditor";
// import DiagramViewer from "@/components/DiagramViewer";
// import { Button } from "@/components/ui/button";
// import { Card, CardContent } from "@/components/ui/card";

// export default function Home() {
//   const [code, setCode] = useState(`class Library {
// public:
//     int id;
//     void issue();
// };

// class Book : public Library {
// public:
//     int name;
//     void returnBook();
// };`);

//   const [diagram, setDiagram] = useState("");

//   const generate = async () => {
//     const res = await fetch("/api/generate", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify({ code }),
//     });

//     const data = await res.json();
//     setDiagram(data.diagram);
//   };

//   // return (

//   //   <div className="min-h-screen flex flex-col bg-gray-100">

//   //     {/* HEADER */}
//   //     <div className="h-16 flex items-center justify-center bg-white border-b shadow">
//   //       <h1 className="text-2xl font-bold">UML Generator</h1>
//   //     </div>

//   //     {/* MAIN CONTENT */}
//   //     <div className="flex-1 grid grid-cols-2 gap-4 p-4">

//   //       {/* Editor */}
//   //       <Card className="h-full">
//   //         <CardContent className="h-full p-2">
//   //           <CodeEditor value={code} onChange={setCode} />
//   //         </CardContent>
//   //       </Card>

//   //       {/* Diagram */}
//   //       <Card className="h-full">
//   //         <CardContent className="h-full p-2 overflow-auto">
//   //           <DiagramViewer chart={diagram} />
//   //         </CardContent>
//   //       </Card>

//   //     </div>

//   //     {/* FOOTER BUTTON */}
//   //     <div className="h-20 flex items-center justify-center bg-white border-t">
//   //       <Button onClick={generate} className="px-6 py-2 text-lg">
//   //         Generate UML
//   //       </Button>
//   //     </div>

//   //   </div>
//   // );
//   return (
//   <div className="h-screen flex flex-col">

//     <div className="h-16 bg-red-200 flex items-center justify-center">
//       HEADER
//     </div>

//     <div className="flex-1 grid grid-cols-2">

//       <div className="bg-blue-200">
//         LEFT PANEL
//       </div>

//       <div className="bg-green-200">
//         RIGHT PANEL
//       </div>

//     </div>

//     <div className="h-20 bg-yellow-200 flex items-center justify-center">
//       BUTTON
//     </div>

//   </div>
// );
// }
"use client";

import { useState } from "react";
import CodeEditor from "@/components/CodeEditor";
import DiagramViewer from "@/components/DiagramViewer";
import { Button } from "@/components/ui/button";

export default function Home() {
  const [code, setCode] = useState(`class Library {
public:
    int id;
    void issue();
};

class Book : public Library {
public:
    int name;
    void returnBook();
};`);

  const [diagram, setDiagram] = useState("");
  const [mode, setMode] = useState("class");

  const generate = async () => {
    const res = await fetch("/api/generate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ code, mode }),
    });

    const data = await res.json();
    setDiagram(data.diagram);
  };

  return (
    <div className="h-screen flex flex-col bg-gray-100">

      {/* Header */}
      <div className="h-16 flex items-center justify-center bg-white border-b">
        <h1 className="text-2xl font-bold">UML Generator</h1>
      </div>

      {/* Main */}
      <div className="flex-1 grid grid-cols-2 gap-4 p-4">
        

        {/* Editor */}
        <div className="bg-white rounded shadow h-full flex flex-col">

          {/* Editor Header with toggle */}
          <div className="h-10 flex items-center justify-between px-3 bg-gray-800 text-white text-sm">
            <span>editor.cpp</span>
          
            <div className="flex gap-2">
              <button
                onClick={() => setMode("class")}
                className={`px-2 py-1 rounded ${mode === "class" ? "bg-blue-600" : "bg-gray-700"}`}
              >
                Class
              </button>
          
              <button
                onClick={() => setMode("usecase")}
                className={`px-2 py-1 rounded ${mode === "usecase" ? "bg-blue-600" : "bg-gray-700"}`}
              >
                Use Case
              </button>
              <button
                onClick={() => setMode("sequence")}
                className={`px-2 py-1 rounded ${mode === "sequence" ? "bg-blue-600" : "bg-gray-700"}`}
              >
                Sequence
              </button>
            </div>
          </div>
          
          {/* Editor */}
          <div className="flex-1">
            <CodeEditor value={code} onChange={setCode} />
          </div>
          
        </div>
        

        {/* Diagram */}
        <div className="bg-white rounded shadow h-full overflow-auto p-2">
          <DiagramViewer chart={diagram} />
        </div>

      </div>

      {/* Footer */}
      <div className="h-20 flex items-center justify-center bg-white border-t">
        <Button onClick={generate}>
          Generate UML
        </Button>
      </div>

    </div>
  );
}