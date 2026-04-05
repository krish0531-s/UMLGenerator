import { ClassModel } from "../models/ClassModel";

export interface IUMLGenerator {
  generate(classes: ClassModel[]): string;
}