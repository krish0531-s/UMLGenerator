import { NextRequest, NextResponse } from "next/server";
import { TreeSitterParser } from "@/backend/parsers/TreeSitterParser";
import { MermaidGenerator } from "@/backend/generators/MermaidGenerator";
import { UMLService } from "@/backend/services/UMLService";
import { UseCaseGenerator } from "@/backend/generators/UseCaseGenerator";
import { SequenceGenerator } from "@/backend/generators/SequenceGenerator";
console.log("API HIT");

export async function POST(req: NextRequest) {
  try{
  const { code, mode } = await req.json();

  const parser = new TreeSitterParser();
  const generator = new MermaidGenerator();
  const service = new UMLService(parser, generator);


  // const diagram = service.generate(code);
  let diagram;

  if (mode === "usecase") {
    const gen = new UseCaseGenerator();
    diagram = gen.generate(code);
  } else if  (mode == "sequence"){
    const gen = new SequenceGenerator();
    diagram = gen.generate(code);
  }
  else {
    const parser = new TreeSitterParser();
    const generator = new MermaidGenerator();
    const service = new UMLService(parser, generator);
  
    diagram = service.generate(code);
  }
  console.log(diagram);
  return NextResponse.json({ diagram });
  }
  catch(err){
    console.error("API ERROR:", err);
    return Response.json({ diagram: "classDiagram\nclass Error {}" });
  }

}