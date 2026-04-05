import { IUMLGenerator } from "./IUMLGenerator";
import { ClassModel } from "../models/ClassModel";

export class MermaidGenerator implements IUMLGenerator {
//   generate(classes: ClassModel[]): string {
//     let diagram = "classDiagram\n";

//     classes.forEach(cls => {
//       cls.attributes.forEach(attr => {
//         diagram += `${cls.name} : ${attr.name}\n`;
//       });

//       cls.methods.forEach(method => {
//         diagram += `${cls.name} : ${method.name}()\n`;
//       });

//       if (cls.inherits) {
//         diagram += `${cls.name} --|> ${cls.inherits}\n`;
//       }
//     });

//     return diagram;
//   }
    generate(classes: ClassModel[]): string {
      let diagram = "classDiagram\n";

      classes.forEach(cls => {
        diagram += `class ${cls.name} {\n`;

        cls.attributes.forEach(attr => {
          diagram += `  ${attr.type || "int"} ${attr.name}\n`;
        });

        cls.methods.forEach(method => {
          diagram += `  ${method.returnType || "void"} ${method.name}()\n`;
        });

        diagram += `}\n`;

        if (cls.inherits) {
          // diagram += `${cls.inherits}--|> ${cls.name}\n`;
        //   diagram += `${cls.name} --|> ${cls.inherits}\n`;
        if (cls.inherits) {
          cls.inherits.forEach(parent => {
             diagram += `${parent} <|-- ${cls.name}\n`;
           });
        }
        }
      });
      if (diagram.trim() === "classDiagram") {
        diagram += "\nclass Empty {}";
      }

      return diagram;
    }
}