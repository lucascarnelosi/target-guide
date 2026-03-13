import { ArrowLeft, ChevronUp } from "lucide-react";
import { departments } from "../data/departments";
import { ProcedureInstruction } from "../components/ProcedureInstruction";
import { useParams } from "react-router-dom";
import slugify from "slugify";

export function DepartmentProcedures() {
  const { name } = useParams()

  const departmentsNames = departments.map(department => department.name)
  const sectionName = departmentsNames.filter(departmentName => slugify(departmentName.toLowerCase()) == name)
  
  const specificDepartmentObject = departments.filter(department => department.name === sectionName.toString())

  return (
    <div className="w-full flex gap-3 flex-col items-start p-4">
      <a href="/target-summary" className="flex items-center gap-1 cursor-pointer text-zinc-700 hover:text-zinc-500">
        <ArrowLeft size={16} />
        Voltar
      </a>
      
      <div className="px-6 w-full">
        <h1 className="text-4xl text-bold py-5">{sectionName}</h1>

        <div className="flex flex-col gap-7">
          {specificDepartmentObject.map(departmentObject => {
            const departmentProcedures = departmentObject.procedures.map(departmentProcedure => {
              return (
                <ProcedureInstruction
                  key={departmentProcedure.procedureId}
                  procedureId={departmentProcedure.procedureId}
                  title={departmentProcedure.title}
                  instructions={departmentProcedure.instructions}
                />
              )
            })
            return departmentProcedures
          })}
        </div>
        
        <div className="flex justify-end items-center w-[95%] mt-5">
          <a href="">
            <ChevronUp size={35} />
          </a>
        </div>
      </div>
    </div>
  )
}