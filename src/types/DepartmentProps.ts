import type { ProcedureInstructionProps } from "./ProcedureInstructionProps"

export interface DepartmentProps {
  id: number
  name: string
  procedures: ProcedureInstructionProps[]
}