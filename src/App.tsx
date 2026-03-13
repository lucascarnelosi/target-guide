import { AppRoutes } from "./routes";

export function App() {
  return (
    <div className="min-h-screen max-w-screen flex justify-center bg-red-800">
      <div className="flex flex-col items-center gap-5 bg-white my-10 border rounded-lg w-[90%] shadow-2xl">
        <AppRoutes />
      </div>
    </div>
  )
}