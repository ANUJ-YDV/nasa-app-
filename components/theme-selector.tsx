"use client"

import { useTheme } from "next-themes"
import { useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Palette, Check } from "lucide-react"

const themes = [
  {
    name: "Space Blue",
    id: "space-blue",
    primary: "oklch(0.5 0.2 260)",
    secondary: "oklch(0.6 0.15 280)",
    accent: "oklch(0.6 0.2 220)",
    description: "Deep space exploration theme",
  },
  {
    name: "Orbital Green",
    id: "orbital-green",
    primary: "oklch(0.5 0.2 150)",
    secondary: "oklch(0.6 0.15 130)",
    accent: "oklch(0.55 0.2 170)",
    description: "Sustainable orbital operations",
  },
  {
    name: "Cosmic Purple",
    id: "cosmic-purple",
    primary: "oklch(0.55 0.25 290)",
    secondary: "oklch(0.6 0.2 320)",
    accent: "oklch(0.5 0.3 270)",
    description: "Advanced space technology",
  },
  {
    name: "Solar Orange",
    id: "solar-orange",
    primary: "oklch(0.65 0.2 45)",
    secondary: "oklch(0.6 0.25 30)",
    accent: "oklch(0.7 0.2 60)",
    description: "Solar power and energy systems",
  },
  {
    name: "Nebula Pink",
    id: "nebula-pink",
    primary: "oklch(0.6 0.2 320)",
    secondary: "oklch(0.65 0.15 340)",
    accent: "oklch(0.55 0.25 300)",
    description: "Cosmic phenomena and exploration",
  },
  {
    name: "Asteroid Gray",
    id: "asteroid-gray",
    primary: "oklch(0.4 0.05 240)",
    secondary: "oklch(0.5 0.1 220)",
    accent: "oklch(0.6 0.15 200)",
    description: "Industrial space operations",
  },
]

export function ThemeSelector() {
  const { theme, setTheme } = useTheme()

  useEffect(() => {
    const previews = document.querySelectorAll<HTMLElement>(".theme-color-preview[data-color]")
    previews.forEach((el) => {
      const color = el.getAttribute("data-color")
      if (color) el.style.backgroundColor = color
    })
  }, [theme])

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Palette className="h-5 w-5" />
          Theme Selector
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          Customize the visual theme of your orbital command center
        </p>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {themes.map((themeObj) => (
            <div
              key={themeObj.id}
              className={`relative p-4 rounded-lg border-2 cursor-pointer transition-all duration-200 hover:scale-105 ${
                theme === themeObj.id ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"
              }`}
              onClick={() => setTheme(themeObj.id)}
            >
              {theme === themeObj.id && (
                <div className="absolute top-2 right-2">
                  <Check className="h-4 w-4 text-primary" />
                </div>
              )}

              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <div className="h-4 w-4 rounded-full border theme-color-preview" data-color={themeObj.primary} />
                  <div className="h-4 w-4 rounded-full border theme-color-preview" data-color={themeObj.secondary} />
                  <div className="h-4 w-4 rounded-full border theme-color-preview" data-color={themeObj.accent} />
                </div>

                <div>
                  <h3 className="font-semibold text-sm">{themeObj.name}</h3>
                  <p className="text-xs text-muted-foreground mt-1">{themeObj.description}</p>
                </div>

                {theme === themeObj.id && (
                  <Badge variant="secondary" className="text-xs">
                    Active Theme
                  </Badge>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 p-4 bg-muted/50 rounded-lg">
          <h4 className="font-medium text-sm mb-2">Theme Preview</h4>
          <div className="flex items-center gap-2">
            <Button size="sm" className="text-xs">
              Primary Button
            </Button>
            <Button size="sm" variant="secondary" className="text-xs">
              Secondary
            </Button>
            <Button size="sm" variant="outline" className="text-xs bg-transparent">
              Outline
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}