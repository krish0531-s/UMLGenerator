import { NextRequest, NextResponse } from "next/server";
import { TreeSitterParser } from "@/backend/parsers/TreeSitterParser";
import { MermaidGenerator } from "@/backend/generators/MermaidGenerator";
import { UMLService } from "@/backend/services/UMLService";
console.log("API HIT");
export async function POST(req: NextRequest) {
  const { code } = await req.json();

  const parser = new TreeSitterParser();
  const generator = new MermaidGenerator();
  const service = new UMLService(parser, generator);


  const diagram = service.generate(code);
  console.log(diagram);
  return NextResponse.json({ diagram });
}