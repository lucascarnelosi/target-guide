import type { ProcedureInstructionProps } from "../types/ProcedureInstructionProps";

export function ProcedureInstruction(p: ProcedureInstructionProps) {
  return (
    <div className="flex flex-col border-t-2">
      <h2 className="text-xl font-bold py-4">{p.title}</h2>
      {p.instructions.map(instruction => {
        return (
          <div
            key={instruction.image}
            className="flex flex-col flex-1 items-start w-full"
          >
            {instruction.description &&
              <p className="mb-3 max-w-[70%] wrap-anywhere">{instruction.description}</p>
            }
            {instruction.image &&
              <img
                src={instruction.image}
                alt="imagem de instrução do procedimento"
                className="mb-5 max-w-[80%]"
              />
            }
          </div>
        )
      })}
    </div>
  )
}