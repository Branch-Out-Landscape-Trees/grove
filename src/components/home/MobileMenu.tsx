import { useState } from "react"
import { Menu, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"

export interface NavItem {
  label: string
  id: string
}

/** The section links live in a slide-out menu on phones and tablets, where the header has no room for them. */
export default function MobileMenu({
  items,
  phone,
  phoneHref,
}: {
  items: NavItem[]
  phone: string
  phoneHref: string
}) {
  const [open, setOpen] = useState(false)

  const go = (e: React.MouseEvent, id: string) => {
    e.preventDefault()
    setOpen(false)
    // Wait for the menu to finish closing: while it is open the page behind it cannot scroll
    window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
      window.history.replaceState(window.history.state, "", `#${id}`)
    }, 300)
  }

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="size-10 text-white hover:bg-white/10 hover:text-white lg:hidden"
          aria-label="Open menu"
        >
          <Menu className="size-5" />
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="site w-4/5 max-w-sm border-bolt-800 bg-bolt-950 text-white">
        <SheetHeader>
          <SheetTitle className="text-sm font-bold tracking-[0.2em] text-spark uppercase">BOLT</SheetTitle>
          <SheetDescription className="sr-only">Jump to a section of the page or call us</SheetDescription>
        </SheetHeader>
        <nav aria-label="Page sections" className="flex flex-col px-4">
          {items.map(item => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={e => go(e, item.id)}
              className="border-b border-white/10 py-4 text-xl font-semibold"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="mt-auto p-4">
          <a
            href={phoneHref}
            className="flex items-center justify-center gap-2 rounded-full bg-spark px-6 py-3.5 text-lg font-bold text-bolt-950"
          >
            <Phone className="size-5" /> {phone}
          </a>
        </div>
      </SheetContent>
    </Sheet>
  )
}
