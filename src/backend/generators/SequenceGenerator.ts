export class SequenceGenerator {
  generate(code: string): string {
    const calls = code.match(/\b(\w+)\s*\(/g);

    let diagram = "sequenceDiagram\n";
    diagram += "actor User\n";
    diagram += "participant System\n";

    if (calls) {
      calls.forEach(c => {
        const name = c.replace("(", "").trim();

        if (
          name !== "if" &&
          name !== "for" &&
          name !== "while" &&
          name !== "switch" &&
          name !== "return"
        ) {
          diagram += `User->>System: ${name}\n`;
        }
      });
    }

    return diagram;
  }
}