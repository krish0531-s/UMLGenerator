// import { ClassModel } from "../models/ClassModel";

// export class ASTTransformer {
//   transform(code: string): ClassModel[] {
//     const classes: ClassModel[] = [];

//     // const regex = /class\s+(\w+)(?:\s*:\s*(?:public|private|protected)?\s*(\w+))?\s*{([\s\S]*?)};/g;
//     const regex = /class\s+(\w+)(?:\s*:\s*([^ {][^{]*))?\s*{([\s\S]*?)}\s*;/g;
//     let match;

//     let parents: string[] = [];

//     if (match[2]) {
//       parents = match[2]
//         .split(",")                          // split multiple parents
//         .map(p => p.trim())                  // remove spaces
//         .map(p => p.split(" ").pop() as string); // remove public/private
//     }

//     if (parents.length > 0) {
//       ClassModel.inherits = parents;
//     }

//     while ((match = regex.exec(code)) !== null) {
//       const className = match[1];
//       const parent = match[2];
//       const body = match[3];

//       const classModel = new ClassModel(className);

//       if (parent) {
//         classModel.inherits = parent;
//       }

//       const lines = body.split("\n");

//       lines.forEach(line => {
//         line = line.trim();

//         // ignore access specifiers
//         if (
//           line === "public:" ||
//           line === "private:" ||
//           line === "protected:"
//         ) return;

//         // METHODS
//         if (
//           line.includes("(") &&
//           line.includes(")") &&
//           !line.includes("<<")
//         ) {
//           const name = line.split("(")[0].trim().split(" ").pop();

//           classModel.methods.push({
//             name: name || "method",
//             returnType: "void",
//           } as any);
//         }

//         // ATTRIBUTES
//         else if (
//           line.endsWith(";") &&
//           !line.includes("<<") &&
//           !line.includes(">>")
//         ) {
//           const clean = line.replace(";", "").trim();
//           const parts = clean.split(/\s+/);

//           if (parts.length === 2) {
//             classModel.attributes.push({
//               type: parts[0],
//               name: parts[1],
//             } as any);
//           }
//         }
//       });

//       classes.push(classModel);
//     }

//     return classes;
//   }
// }
import { ClassModel } from "../models/ClassModel";

export class ASTTransformer {
  transform(code: string): ClassModel[] {
    const classes: ClassModel[] = [];

    const regex = /class\s+(\w+)(?:\s*:\s*([^ {][^{]*))?\s*{([\s\S]*?)}\s*;/g;
    let match;

    while ((match = regex.exec(code)) !== null) {
      const className = match[1];
      const parent = match[2];
      const body = match[3];

      const classModel = new ClassModel(className);

      // ✅ FIXED INHERITANCE (ONLY CHANGE)
      let parents: string[] = [];

      if (parent) {
        parents = parent
          .split(",")
          .map(p => p.trim())
          .map(p => p.split(" ").pop() as string);
      }

      if (parents.length > 0) {
        classModel.inherits = parents;
      }

      const lines = body.split("\n");

      lines.forEach(line => {
        line = line.trim();

        // ignore access specifiers
        if (
          line === "public:" ||
          line === "private:" ||
          line === "protected:"
        ) return;

        // METHODS
        if (
          line.includes("(") &&
          line.includes(")") &&
          !line.includes("<<")
        ) {
          const name = line.split("(")[0].trim().split(" ").pop();

          classModel.methods.push({
            name: name || "method",
            returnType: "void",
          } as any);
        }

        // ATTRIBUTES
        else if (
          line.endsWith(";") &&
          !line.includes("<<") &&
          !line.includes(">>")
        ) {
          const clean = line.replace(";", "").trim();
          const parts = clean.split(/\s+/);

          if (parts.length === 2) {
            classModel.attributes.push({
              type: parts[0],
              name: parts[1],
            } as any);
          }
        }
      });

      classes.push(classModel);
    }

    return classes;
  }
}