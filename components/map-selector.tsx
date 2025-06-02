"use client"

import { useEffect, useRef, useState } from "react"

interface MapSelectorProps {
  onLocationSelect: (coords: [number, number]) => void
  selectedLocation: [number, number] | null
}

export default function MapSelector({ onLocationSelect, selectedLocation }: MapSelectorProps) {
  const mapContainerRef = useRef<HTMLDivElement>(null)
  const mapRef = useRef<any>(null)
  const markerRef = useRef<any>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let isMounted = true

    const initializeMap = async () => {
      try {
        if (!mapContainerRef.current) return

        // Load Leaflet from CDN if not already loaded
        if (!(window as any).L) {
          // Load CSS
          const cssLink = document.createElement("link")
          cssLink.rel = "stylesheet"
          cssLink.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
          document.head.appendChild(cssLink)

          // Load JS
          const script = document.createElement("script")
          script.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"
          script.onload = () => {
            if (isMounted) {
              initMap()
            }
          }
          script.onerror = () => {
            if (isMounted) {
              setError("Failed to load map library")
              setIsLoading(false)
            }
          }
          document.head.appendChild(script)
        } else {
          initMap()
        }

        function initMap() {
          if (!isMounted || !mapContainerRef.current) return

          const L = (window as any).L

          // Initialize map
          mapRef.current = L.map(mapContainerRef.current, {
            center: [23.685, 90.3563],
            zoom: 7,
            zoomControl: true,
            scrollWheelZoom: true,
          })

          // Add tile layer
          L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
            attribution: "© OpenStreetMap contributors",
            maxZoom: 19,
          }).addTo(mapRef.current)

          // Add click handler
          mapRef.current.on("click", (e: any) => {
            const coords: [number, number] = [e.latlng.lat, e.latlng.lng]
            onLocationSelect(coords)
          })

          setIsLoading(false)
        }
      } catch (err) {
        console.error("Error initializing map:", err)
        if (isMounted) {
          setError("Failed to load map. Please refresh the page.")
          setIsLoading(false)
        }
      }
    }

    initializeMap()

    return () => {
      isMounted = false
      if (mapRef.current) {
        mapRef.current.remove()
        mapRef.current = null
      }
    }
  }, [onLocationSelect])

  useEffect(() => {
    if (!mapRef.current || isLoading || !(window as any).L) return

    const L = (window as any).L

    // Remove existing marker
    if (markerRef.current) {
      mapRef.current.removeLayer(markerRef.current)
    }

    // Add new marker if location is selected
    if (selectedLocation) {
      markerRef.current = L.marker(selectedLocation).addTo(mapRef.current)
      mapRef.current.setView(selectedLocation, 12)
    }
  }, [selectedLocation, isLoading])

  if (error) {
    return (
      <div className="w-full h-64 flex items-center justify-center bg-red-50 rounded-lg border">
        <div className="text-center p-4">
          <p className="text-red-600 mb-2">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 text-sm"
          >
            Refresh Page
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="relative">
      <div ref={mapContainerRef} className="w-full h-64 rounded-lg border" />
      <div className="absolute top-2 left-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded text-xs">
        Click to select location
      </div>
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-white/80 rounded-lg">
          <div className="text-center">
            <div className="inline-block h-6 w-6 animate-spin rounded-full border-4 border-solid border-current border-r-transparent"></div>
            <p className="mt-2 text-sm">Loading map...</p>
          </div>
        </div>
      )}
    </div>
  )
}
