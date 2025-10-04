"use client"

import { useState, useEffect, useRef } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { OrbitalVisualization } from "@/components/orbital-visualization"
import { SatelliteInterior } from "@/components/satellite-interior"
import { BlockchainDashboard } from "@/components/blockchain-dashboard"
import { SymbioticsPanel } from "@/components/symbiotics-panel"
import { OrbNetPanel } from "@/components/orbnet-panel"
import { AnalyticsPanel } from "@/components/analytics-panel"
import { ThemeSelector } from "@/components/theme-selector"
import { Satellite, Recycle, Network, BarChart3, Database, Settings, Palette, X } from "lucide-react"
import { MoonIcon, SunIcon, BookOpenIcon, InformationCircleIcon, FolderIcon } from '@heroicons/react/24/outline'

function useThemeToggle() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window === 'undefined') return 'light';
    const stored = localStorage.getItem('theme');
    if (stored === 'light' || stored === 'dark') return stored;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme(t => (t === 'dark' ? 'light' : 'dark'));
  return { theme, toggleTheme };
}

export default function OrbitalApp() {
  const { theme, toggleTheme } = useThemeToggle();
  const [viewMode, setViewMode] = useState<"orbital" | "interior">("orbital")
  const [selectedSatelliteIndex, setSelectedSatelliteIndex] = useState<number | null>(null)
  const [activeView, setActiveView] = useState("visualization")
  const [drawerOpen, setDrawerOpen] = useState(false)
  const settingsBtnRef = useRef<HTMLButtonElement>(null)
  const settingsDrawerRef = useRef<HTMLElement>(null)
  const backdropRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const btn = settingsBtnRef.current!
    const drawer = settingsDrawerRef.current!
    const backdrop = backdropRef.current!

    function openDrawer() {
      setDrawerOpen(true)
      btn.setAttribute('aria-expanded', 'true')
      setTimeout(() => { drawer.focus() }, 100)
    }
    function closeDrawer() {
      setDrawerOpen(false)
      btn.setAttribute('aria-expanded', 'false')
      btn.focus()
    }
    function onBtnClick() { openDrawer() }
    function onBtnKeyDown(e: KeyboardEvent) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openDrawer() }
    }
    function onDrawerKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') closeDrawer()
      if (e.key === 'Tab') {
        const focusable = drawer.querySelectorAll<HTMLElement>('a,button,input,select,textarea,[tabindex]:not([tabindex="-1"])')
        if (!focusable.length) return
        const first = focusable[0], last = focusable[focusable.length-1]
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
      }
    }
    function onBackdropClick(e: MouseEvent) {
      if (drawerOpen && e.target === backdrop) {
        closeDrawer()
      }
    }
    btn.addEventListener('click', onBtnClick)
    btn.addEventListener('keydown', onBtnKeyDown as any)
    drawer.addEventListener('keydown', onDrawerKeyDown as any)
    backdrop.addEventListener('mousedown', onBackdropClick as any)
    return () => {
      btn.removeEventListener('click', onBtnClick)
      btn.removeEventListener('keydown', onBtnKeyDown as any)
      drawer.removeEventListener('keydown', onDrawerKeyDown as any)
      backdrop.removeEventListener('mousedown', onBackdropClick as any)
    }
  }, [drawerOpen])

  const handleViewInterior = (satelliteIndex: number) => {
    setSelectedSatelliteIndex(satelliteIndex)
    setViewMode("interior")
  }

  const handleBackToOrbital = () => {
    setViewMode("orbital")
    setSelectedSatelliteIndex(null)
  }

  const handleNavClick = (view: string) => {
    setActiveView(view)
  }

  // Drawer and backdrop classes
  const drawerClass = `settings-drawer fixed top-0 right-0 h-full w-[min(90vw,400px)] max-w-full bg-transparent text-card-foreground shadow-2xl z-[101] outline-none transition-transform duration-400 ease-in-out ${drawerOpen ? 'translate-x-0' : 'translate-x-full'} opacity-${drawerOpen ? '100' : '0'} pointer-events-${drawerOpen ? 'auto' : 'none'}`

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-gradient-to-r from-card/80 via-card/50 to-card/80 backdrop-blur-md shadow-lg">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-lg">
                  <Satellite className="h-6 w-6 text-primary-foreground animate-pulse" />
                </div>
                <div className="absolute -top-1 -right-1 h-3 w-3 bg-green-500 rounded-full animate-ping"></div>
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  Orbital Symbiotics Command
                </h1>
                <p className="text-sm text-muted-foreground">LEO Debris Management & OrbNet Integration Platform</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 bg-green-500 rounded-full animate-pulse"></div>
                <Badge variant="secondary" className="bg-green-500/10 text-green-600 border-green-500/20">
                  System Online
                </Badge>
              </div>
              {/* ThemesButton now only in Settings drawer, not in top bar */}
              <button
                id="settingsBtn"
                data-testid="settings-button"
                type="button"
                aria-controls="settingsDrawer"
                aria-expanded={drawerOpen ? true : false}
                className="gap-2 bg-transparent border border-input rounded-md px-3 py-2 flex items-center text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
                ref={settingsBtnRef}
              >
                <Settings className="h-4 w-4" />
                Settings
              </button>
            </div>
          </div>
        </div>
      </header>
      {/* ThemeSelector is now only toggled inside the Settings drawer */}
      {/* Backdrop for settings drawer: only under the drawer, not full screen */}
      <div
        ref={backdropRef}
        className={`fixed top-0 right-0 h-full w-[min(90vw,400px)] max-w-full z-[100] transition-all duration-1000 ${drawerOpen ? 'backdrop-blur-sm bg-black/40 opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
  aria-hidden={!drawerOpen ? true : false}
      ></div>
      {/* Settings Drawer (off-canvas, right only, transparent) */}
      <aside
        id="settingsDrawer"
        data-testid="settings-drawer"
        className={`settings-drawer fixed top-0 right-0 h-full w-[min(90vw,400px)] max-w-full bg-transparent text-card-foreground shadow-2xl z-[101] outline-none transition-transform duration-1000 ease-in-out ${drawerOpen ? 'translate-x-0' : 'translate-x-full'} opacity-${drawerOpen ? '100' : '0'} pointer-events-${drawerOpen ? 'auto' : 'none'} flex flex-col`}
        tabIndex={-1}
        aria-label="Settings Drawer"
        aria-modal="true"
        role="dialog"
        ref={settingsDrawerRef}
      >
        <div className="flex justify-between items-center p-6 pb-2 shrink-0">
          <h2 className="text-xl font-bold">Settings</h2>
          <button
            type="button"
            aria-label="Close Settings"
            className="rounded-full p-1 hover:bg-accent focus:outline-none focus:ring-2 focus:ring-ring"
            onClick={() => setDrawerOpen(false)}
          >
            <X className="h-6 w-6" />
          </button>
        </div>
        <div className="px-6 pb-6 flex-1 min-h-0 overflow-y-auto pr-1">
          {/* Toggleable ThemeSelector only in drawer */}
          <ThemeSelector />
          <ul className="settings-list flex flex-col gap-2 mt-4">
            <li>
              <button id="btnDocs" type="button" className="w-full flex items-center gap-3 px-3 py-2 rounded-md hover:bg-accent focus:outline-none focus:ring-2 focus:ring-ring transition">
                <span className="icon w-6 h-6" aria-hidden="true"><BookOpenIcon className="w-6 h-6" /></span>
                <span>Documentation</span>
              </button>
            </li>
            <li>
              <button id="btnAbout" type="button" className="w-full flex items-center gap-3 px-3 py-2 rounded-md hover:bg-accent focus:outline-none focus:ring-2 focus:ring-ring transition">
                <span className="icon w-6 h-6" aria-hidden="true"><InformationCircleIcon className="w-6 h-6" /></span>
                <span>About</span>
              </button>
            </li>
            <li>
              <button id="btnProfileFolder" type="button" className="w-full flex items-center gap-3 px-3 py-2 rounded-md hover:bg-accent focus:outline-none focus:ring-2 focus:ring-ring transition">
                <span className="icon w-6 h-6" aria-hidden="true"><FolderIcon className="w-6 h-6" /></span>
                <span>Profile Folder</span>
              </button>
            </li>
          </ul>
        </div>
      </aside>
      <main className="container mx-auto px-4 py-6">
        <Tabs value={activeView} onValueChange={setActiveView} className="space-y-6">
          <TabsList className="grid w-full grid-cols-5 bg-card/50 backdrop-blur-sm border shadow-lg">
            <TabsTrigger
              value="visualization"
              className="flex items-center gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground transition-all duration-200"
              onClick={() => handleNavClick("visualization")}
            >
              <Satellite className="h-4 w-4" />
              <span className="hidden sm:inline">3D Orbital View</span>
              <span className="sm:hidden">3D View</span>
            </TabsTrigger>
            <TabsTrigger
              value="blockchain"
              className="flex items-center gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground transition-all duration-200"
              onClick={() => handleNavClick("blockchain")}
            >
              <Database className="h-4 w-4" />
              <span className="hidden sm:inline">Blockchain Data</span>
              <span className="sm:hidden">Blockchain</span>
            </TabsTrigger>
            <TabsTrigger
              value="symbiotics"
              className="flex items-center gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground transition-all duration-200"
              onClick={() => handleNavClick('symbiotics')}
            >
              <Recycle className="h-4 w-4" />
              <span className="hidden sm:inline">Synthetics</span>
              <span className="sm:hidden">Debris</span>
            </TabsTrigger>
            <TabsTrigger
              value="orbnet"
              className="flex items-center gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground transition-all duration-200"
              onClick={() => handleNavClick('orbnet')}
            >
              <Network className="h-4 w-4" />
              <span className="hidden sm:inline">CelNet</span>
              <span className="sm:hidden">Network</span>
            </TabsTrigger>
            <TabsTrigger
              value="analytics"
              className="flex items-center gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground transition-all duration-200"
              onClick={() => handleNavClick('analytics')}
            >
              <BarChart3 className="h-4 w-4" />
              <span className="hidden sm:inline">Analytics</span>
              <span className="sm:hidden">Stats</span>
            </TabsTrigger>
          </TabsList>
          <TabsContent value="visualization" className="space-y-6">
            <Card className="border-primary/20 bg-gradient-to-br from-card via-card to-card/80 shadow-xl">
              <CardHeader className="bg-gradient-to-r from-primary/5 to-secondary/5">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2 text-xl">
                      <Satellite className="h-5 w-5 text-primary" />
                      {viewMode === "orbital" ? "Low Earth Orbit Command Center" : "Satellite Interior View"}
                    </CardTitle>
                    <CardDescription className="text-base">
                      {viewMode === "orbital"
                        ? "Real-time 3D visualization of orbital operations, debris tracking, and satellite management"
                        : "Detailed interior view of satellite systems, robotic arms, furnace, and 3D printer"}
                    </CardDescription>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="bg-primary/20 text-primary-foreground border-primary/50">
                      Live Data
                    </Badge>
                    <Badge variant="outline" className="bg-secondary/20 text-secondary-foreground border-secondary/50">
                      Interactive
                    </Badge>
                    {viewMode === "interior" && (
                      <Badge variant="outline" className="bg-purple-500/10 text-purple-600 border-purple-500/30">
                        Interior View
                      </Badge>
                    )}
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-6">
                {viewMode === "orbital" ? (
                  <OrbitalVisualization onViewInterior={handleViewInterior} />
                ) : (
                  <SatelliteInterior onBack={handleBackToOrbital} />
                )}
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="blockchain" className="space-y-6">
            <BlockchainDashboard />
          </TabsContent>
          <TabsContent value="symbiotics" className="space-y-6">
            <SymbioticsPanel />
          </TabsContent>
          <TabsContent value="orbnet" className="space-y-6">
            <OrbNetPanel />
          </TabsContent>
          <TabsContent value="analytics" className="space-y-6">
            <AnalyticsPanel />
          </TabsContent>
        </Tabs>
      </main>
      <div className="fixed bottom-4 right-4 z-50">
        <Card className="bg-card/90 backdrop-blur-sm border-primary/20 shadow-lg">
          <CardContent className="p-3">
            <div className="flex items-center gap-2 text-xs">
              <div className="h-2 w-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-muted-foreground">System Status:</span>
              <span className="text-green-600 font-medium">Operational</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
