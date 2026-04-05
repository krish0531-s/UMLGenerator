import { AttributeModel } from "./AttributeModel";
import { MethodModel } from "./MethodModel";
export class ClassModel {
  name: string;
  attributes: AttributeModel[] = [];
  methods: MethodModel[] = [];
  inherits?: string[];

  constructor(name: string) {
    this.name = name;
  }
}