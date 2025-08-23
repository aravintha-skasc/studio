import Link from "next/link"
import {
  Bell,
  LayoutDashboard,
  Menu,
  Settings,
  MapPin,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Logo } from "./logo"
import type { LocationData } from "@/lib/data"

function LanguageIcon(props: React.SVGProps<SVGSVGElement>) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            {...props}
        >
            <path d="M6.38 13.62a2.33 2.33 0 0 1-2.12.72c-1.17 0-2.12-.9-2.12-2s.95-2 2.12-2a2.4 2.4 0 0 1 2.22.9" />
            <path d="M5.31 10.33V5.31h1.59" />
            <path d="M12.28 17.56a4.67 4.67 0 0 1-3.69-1.59 4.81 4.81 0 0 1-1.27-3.64c0-2.54 2.06-4.59 4.59-4.59s4.59 2.05 4.59 4.59a4.75 4.75 0 0 1-1.38 3.53" />
            <path d="M16.88 12.31h1.88a2.35 2.35 0 0 1 2.34 2.33v.09a2.2 2.2 0 0 1-.49 1.45 2.08 2.08 0 0 1-1.4.64 2.5 2.5 0 0 1-2.07-.86" />
            <path d="M18.82 12.4v-1.59c0-2.01.99-2.92 2.92-2.92" />
        </svg>
    )
}

interface HeaderProps {
    locations: LocationData[];
    activeLocation: LocationData;
    onLocationChange: (location: LocationData) => void;
}

export function Header({ locations, activeLocation, onLocationChange }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background px-4 sm:px-6">
       <Link
          href="#"
          className="group flex h-10 w-10 shrink-0 items-center justify-center gap-2 rounded-full bg-primary text-lg font-semibold text-primary-foreground md:text-base"
        >
          <Logo className="h-6 w-6 text-primary-foreground" />
          <span className="sr-only">Aqua Insight</span>
        </Link>
      <Sheet>
        <SheetTrigger asChild>
          <Button size="icon" variant="outline" className="sm:hidden">
            <Menu className="h-5 w-5" />
            <span className="sr-only">Toggle Menu</span>
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="sm:max-w-xs">
          <nav className="grid gap-6 text-lg font-medium">
            <Link
              href="#"
              className="group flex h-10 w-10 shrink-0 items-center justify-center gap-2 rounded-full bg-primary text-lg font-semibold text-primary-foreground md:text-base"
            >
              <Logo className="h-6 w-6 text-primary-foreground" />
              <span className="sr-only">Aqua Insight</span>
            </Link>
            <Link
              href="#"
              className="flex items-center gap-4 px-2.5 text-muted-foreground hover:text-foreground"
            >
              <LayoutDashboard className="h-5 w-5" />
              Dashboard
            </Link>
            <Link
              href="#"
              className="flex items-center gap-4 px-2.5 text-foreground"
            >
              <Bell className="h-5 w-5" />
              Alerts
            </Link>
            <Link
              href="#"
              className="flex items-center gap-4 px-2.5 text-muted-foreground hover:text-foreground"
            >
              <Settings className="h-5 w-5" />
              Settings
            </Link>
          </nav>
        </SheetContent>
      </Sheet>
      <div className="relative ml-auto flex items-center gap-2 md:grow-0">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                <span className="hidden md:inline">{activeLocation.name}</span>
                 <span className="inline md:hidden">Location</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Select Location</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {locations.map((location) => (
                <DropdownMenuItem key={location.id} onClick={() => onLocationChange(location)}>
                  {location.name}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
      </div>
       <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon">
            <LanguageIcon className="h-5 w-5" />
            <span className="sr-only">language</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem>English</DropdownMenuItem>
          <DropdownMenuItem>தமிழ் (Tamil)</DropdownMenuItem>
          <DropdownMenuItem>हिन्दी (Hindi)</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon" className="overflow-hidden rounded-full">
             <Avatar className="h-9 w-9">
              <AvatarImage src="https://images.unsplash.com/photo-1742414335734-9540236ed971?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxNnx8d2F0ZXIlMjBkcm9wbGV0JTIwbG9nb3xlbnwwfHx8fDE3NTU5NDM2MzR8MA&ixlib=rb-4.1.0&q=80&w=1080" alt="User Avatar" data-ai-hint="person avatar"/>
              <AvatarFallback>AD</AvatarFallback>
            </Avatar>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuLabel>My Account</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem>Settings</DropdownMenuItem>
          <DropdownMenuItem>Support</DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem>Logout</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
  )
}
