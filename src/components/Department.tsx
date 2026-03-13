import { useNavigate } from "react-router-dom";
import type { DepartmentProps } from "../types/DepartmentProps";
import { ExternalLink } from "lucide-react";
import slugify from "slugify";

export function Department(p: DepartmentProps) {
  const navigate = useNavigate()
  
  return (
    <div className="flex flex-col flex-1 gap-4 p-4 border rounded-lg">
      <div 
        className="flex items-center justify-center gap-2 bg-white text-xl border rounded-lg p-2 cursor-pointer hover:bg-red-700 hover:text-white hover:underline transition-colors"
        onClick={() => navigate(`/departamento/${slugify(p.name.toLowerCase())}`)}
      >
        <span>
          {p.name}
        </span>
        <ExternalLink size={18} />
      </div>
      <ul className="flex flex-col flex-1 bg-white py-2 px-4 border-2 border-dashed rounded-lg">
        {p.procedures.map(procedure => {
          return (
            <li
              key={procedure.procedureId}
            >
              - {procedure.title}
            </li>
          )
        })}
      </ul>
    </div>
  )
}