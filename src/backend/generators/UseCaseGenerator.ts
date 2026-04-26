// export class UseCaseGenerator {
//   generate(code: string): string {
//     const useCases = new Set<string>();

//     // find all function calls
//     const matches = code.match(/\b(\w+)\s*\(/g);

//     if (matches) {
//       matches.forEach(m => {
//         const name = m.replace("(", "").trim();

//         // ignore common keywords + C++ stuff
//         if (
//           name !== "if" &&
//           name !== "for" &&
//           name !== "while" &&
//           name !== "switch" &&
//           name !== "return" &&
//           name !== "cout" &&
//           name !== "cin"
//         ) {
//           useCases.add(name);
//         }
//       });
//     }

//     let diagram = "graph TD\n";

//     useCases.forEach(uc => {
//       diagram += `User --> ${uc}\n`;
//     });

//     return diagram;
//   }
// }



// export class UseCaseGenerator {
//   generate(code: string): string {
//     const useCases = new Set<string>();
//     const adminCases = new Set<string>();
//     const includeRelations: string[] = [];
//     const extendRelations: string[] = [];

//     const matches = code.match(/\b(\w+)\s*\(/g);

//     if (matches) {
//       matches.forEach(m => {
//         const name = m.replace("(", "").trim();

//         // ignore keywords
//         if (
//           ["if", "for", "while", "switch", "return", "cout", "cin"].includes(name)
//         ) return;

//         // === RULE 1: Detect Admin functions ===
//         if (
//           name.toLowerCase().includes("add") ||
//           name.toLowerCase().includes("delete") ||
//           name.toLowerCase().includes("update")
//         ) {
//           adminCases.add(name);
//         } else {
//           useCases.add(name);
//         }

//         // === RULE 2: Include relationships ===
//         if (name.toLowerCase().includes("validate")) {
//           includeRelations.push(`borrowBook -->|include| ${name}`);
//         }

//         // === RULE 3: Extend relationships ===
//         if (name.toLowerCase().includes("calculate")) {
//           extendRelations.push(`returnBook -->|extend| ${name}`);
//         }
//       });
//     }

//     let diagram = "graph TD\n";

//     // USER actions
//     useCases.forEach(uc => {
//       diagram += `User --> ${uc}\n`;
//     });

//     // ADMIN actions
//     adminCases.forEach(ac => {
//       diagram += `Admin --> ${ac}\n`;
//     });

//     // relationships
//     includeRelations.forEach(r => (diagram += r + "\n"));
//     extendRelations.forEach(r => (diagram += r + "\n"));

//     return diagram;
//   }
// }

export class UseCaseGenerator {
  generate(code: string): string {
    const userCases = new Set<string>();
    const adminCases = new Set<string>();
    const includes: string[] = [];
    const extendsR: string[] = [];

    const matches = code.match(/\b(\w+)\s*\(/g);

    if (matches) {
      matches.forEach(m => {
        const name = m.replace("(", "").trim();

        // ignore keywords
        if (
          ["if", "for", "while", "switch", "return", "cout", "cin", "main"].includes(name)
        ) return;

        // === Actor detection ===
        if (
          name.toLowerCase().includes("add") ||
          name.toLowerCase().includes("delete") ||
          name.toLowerCase().includes("update")
        ) {
          adminCases.add(name);
        } else {
          userCases.add(name);
        }

        // === Include ===
        if (name.toLowerCase().includes("validate")) {
          includes.push(`borrowBook -.->|<<include>>| ${name}`);
        }

        // === Extend ===
        if (name.toLowerCase().includes("calculate")) {
          extendsR.push(`returnBook -.->|<<extend>>| ${name}`);
        }
      });
    }

    let diagram = "flowchart LR\n";

    // === Actors ===
    diagram += "User[User]\n";
    if (adminCases.size > 0) {
      diagram += "Admin[Admin]\n";
    }

    // === Use cases ===
    userCases.forEach(uc => {
      diagram += `${uc}(( ${uc} ))\n`;
      diagram += `User --> ${uc}\n`;
    });

    adminCases.forEach(ac => {
      diagram += `${ac}(( ${ac} ))\n`;
      diagram += `Admin --> ${ac}\n`;
    });

    // === Relationships ===
    includes.forEach(i => (diagram += i + "\n"));
    extendsR.forEach(e => (diagram += e + "\n"));

    return diagram;
  }
}