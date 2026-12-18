import { Moon, Sun } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useConfigContext } from "@/context/ConfigContext"

const ThemeToggle = () => {
  const { isDark, setIsDark } = useConfigContext()

  const toggleTheme = () => setIsDark(!isDark)

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggleTheme}
      className="size-10 text-white hover:bg-white/10 hover:text-white"
    >
      {isDark ? <Sun className="size-4" /> : <Moon className="size-4" />}
      <span className="sr-only">Toggle theme</span>
    </Button>
  )
}

export default ThemeToggle
