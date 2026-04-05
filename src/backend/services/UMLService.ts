import { IParser } from "../parsers/IParser";
import { IUMLGenerator } from "../generators/IUMLGenerator";
import { ASTTransformer } from "../transformers/ASTTransformer";

export class UMLService {
  private transformer = new ASTTransformer();

  constructor(
    private parser: IParser,
    private generator: IUMLGenerator
  ) {}

  generate(code: string): string {
    const tree = this.parser.parse(code);
    const classes = this.transformer.transform(tree);
    return this.generator.generate(classes);
  }
}