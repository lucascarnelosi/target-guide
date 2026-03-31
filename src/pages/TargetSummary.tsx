import { Department } from "../components/Department"
import { departments } from "../data/departments"

export function TargetSummary() {
  return (
    <>
      <h1 className="text-4xl mt-5 px-7 py-5">Guia Target - Virginia Refrigerados</h1>
      <div className="flex flex-wrap flex-1 gap-10 mb-15 w-[90%]">
        {departments.map(department => {
          const procedures = department.procedures.map(procedure => {
            return procedure
          })
          
          return (
            <Department
              key={department.id}
              id={department.id}
              name={department.name}
              procedures={procedures}
            />
          )
        })}
      </div>
    </>
  )
}