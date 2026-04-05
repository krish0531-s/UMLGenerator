import { IParser } from "./IParser";

export class TreeSitterParser implements IParser {
  parse(code: string) {
    return code;
  }
}