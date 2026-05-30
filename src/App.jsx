import { Button } from "./components/ui/button"

function App() {
  return (
    <div className="flex h-screen items-center justify-center bg-gray-100">
      <h1 className="text-3xl font-bold text-blue-600">
        Tailwind CSS fonctionne avec React !
      </h1>
      <Button className="ml-4">Cliquez-moi</Button>
    </div>
  )
}

export default App
