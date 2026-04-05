export class UseCaseGenerator {
  generate(code: string): string {
    const useCases = new Set<string>();

    // find all function calls
    const matches = code.match(/\b(\w+)\s*\(/g);

    if (matches) {
      matches.forEach(m => {
        const name = m.replace("(", "").trim();

        // ignore common keywords + C++ stuff
        if (
          name !== "if" &&
          name !== "for" &&
          name !== "while" &&
          name !== "switch" &&
          name !== "return" &&
          name !== "cout" &&
          name !== "cin"
        ) {
          useCases.add(name);
        }
      });
    }

    let diagram = "graph TD\n";

    useCases.forEach(uc => {
      diagram += `User --> ${uc}\n`;
    });

    return diagram;
  }
}