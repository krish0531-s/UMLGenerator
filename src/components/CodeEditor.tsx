"use client";

import Editor from "@monaco-editor/react";

export default function CodeEditor({ value, onChange }: any) {
  return (
    // <Editor
    //   height="400px"
    //   defaultLanguage="cpp"
    //   value={value}
    //   onChange={onChange}
    // />
    <div className="h-full">
      <Editor
        height="100%"
        defaultLanguage="cpp"
        value={value}
        onChange={onChange}
      />
    </div>
    
  );
}