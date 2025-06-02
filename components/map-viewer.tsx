"use client"

import { useEffect, useRef, useState } from "react"
import type { Person } from "@/components/home-page"

interface MapViewerProps {
  data: Person[]
  onMarkerClick: (person: Person) => void
  showClusters: boolean
  showHeatmap: boolean
}

export default function MapViewer({ data, onMarkerClick, showClusters, showHeatmap }: MapViewerProps) {
  const mapContainerRef = useRef<HTMLDivElement>(null)
  const mapRef = useRef<any>(null)
  const markersLayerRef = useRef<any>(null)
  const heatLayerRef = useRef<any>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let isMounted = true

    const initializeMap = async () => {
      try {
        if (!mapContainerRef.current) return

        // Load Leaflet from CDN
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
              loadPluginsAndInitialize()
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
          loadPluginsAndInitialize()
        }

        async function loadPluginsAndInitialize() {
          try {
            // Load MarkerCluster plugin
            if (!(window as any).L.markerClusterGroup) {
              const clusterCss = document.createElement("link")
              clusterCss.rel = "stylesheet"
              clusterCss.href = "https://unpkg.com/leaflet.markercluster@1.5.3/dist/MarkerCluster.css"
              document.head.appendChild(clusterCss)

              const clusterDefaultCss = document.createElement("link")
              clusterDefaultCss.rel = "stylesheet"
              clusterDefaultCss.href = "https://unpkg.com/leaflet.markercluster@1.5.3/dist/MarkerCluster.Default.css"
              document.head.appendChild(clusterDefaultCss)

              const clusterScript = document.createElement("script")
              clusterScript.src = "https://unpkg.com/leaflet.markercluster@1.5.3/dist/leaflet.markercluster.js"
              clusterScript.onload = () => {
                loadHeatmapAndInitialize()
              }
              document.head.appendChild(clusterScript)
            } else {
              loadHeatmapAndInitialize()
            }

            function loadHeatmapAndInitialize() {
              // Load Heatmap plugin
              if (!(window as any).L.heatLayer) {
                const heatScript = document.createElement("script")
                heatScript.src = "https://unpkg.com/leaflet.heat@0.2.0/dist/leaflet-heat.js"
                heatScript.onload = () => {
                  initMap()
                }
                document.head.appendChild(heatScript)
              } else {
                initMap()
              }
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

              setIsLoading(false)
            }
          } catch (err) {
            console.error("Error loading plugins:", err)
            if (isMounted) {
              setError("Failed to load map plugins")
              setIsLoading(false)
            }
          }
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
  }, [])

  useEffect(() => {
    if (!mapRef.current || isLoading || !(window as any).L) return

    const updateMapData = () => {
      try {
        const L = (window as any).L

        // Clear existing layers
        if (markersLayerRef.current) {
          mapRef.current.removeLayer(markersLayerRef.current)
          markersLayerRef.current = null
        }
        if (heatLayerRef.current) {
          mapRef.current.removeLayer(heatLayerRef.current)
          heatLayerRef.current = null
        }

        // Create custom icons
        const createMarkerIcon = (type: "martyr" | "injured") => {
          const color = type === "martyr" ? "#ef4444" : "#f97316"
          return L.divIcon({
            className: "custom-marker",
            html: `
              <div style="
                width: 24px;
                height: 24px;
                background-color: ${color};
                border: 2px solid white;
                border-radius: 50%;
                box-shadow: 0 2px 4px rgba(0,0,0,0.3);
                display: flex;
                align-items: center;
                justify-content: center;
              ">
                <div style="
                  width: 8px;
                  height: 8px;
                  background-color: white;
                  border-radius: 50%;
                "></div>
              </div>
            `,
            iconSize: [24, 24],
            iconAnchor: [12, 12],
          })
        }

        if (showClusters && L.markerClusterGroup) {
          // Create marker cluster group
          markersLayerRef.current = L.markerClusterGroup({
            chunkedLoading: true,
            spiderfyOnMaxZoom: true,
            showCoverageOnHover: false,
            zoomToBoundsOnClick: true,
          })

          data.forEach((person) => {
            const icon = createMarkerIcon(person.type)
            const marker = L.marker(person.coordinates, { icon })
              .bindPopup(`
                <div style="padding: 8px; min-width: 200px;">
                  <h3 style="font-weight: 600; font-size: 16px; margin-bottom: 4px;">${person.name}</h3>
                  <p style="font-size: 14px; color: #666; margin-bottom: 8px;">
                    ${person.type === "martyr" ? "Martyr" : "Injured"}
                    ${person.verified ? " ✓" : ""}
                  </p>
                  <p style="font-size: 14px; margin-bottom: 8px;">${person.district}, ${person.division}</p>
                  <p style="font-size: 12px; color: #888;">Click marker for details</p>
                </div>
              `)
              .on("click", () => onMarkerClick(person))

            markersLayerRef.current.addLayer(marker)
          })

          mapRef.current.addLayer(markersLayerRef.current)
        }

        if (showHeatmap && L.heatLayer) {
          // Create heatmap data
          const heatData = data.map((person) => [
            person.coordinates[0],
            person.coordinates[1],
            person.type === "martyr" ? 1.0 : 0.7,
          ])

          heatLayerRef.current = L.heatLayer(heatData, {
            radius: 25,
            blur: 15,
            maxZoom: 17,
            gradient: {
              0.0: "#3182ce",
              0.5: "#f97316",
              1.0: "#ef4444",
            },
          })

          mapRef.current.addLayer(heatLayerRef.current)
        }
      } catch (err) {
        console.error("Error updating map data:", err)
      }
    }

    updateMapData()
  }, [data, onMarkerClick, showClusters, showHeatmap, isLoading])

  if (error) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-red-50">
        <div className="text-center p-4">
          <p className="text-red-600 mb-2">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700"
          >
            Refresh Page
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="relative w-full h-full">
      <div ref={mapContainerRef} className="w-full h-full" />
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-white/80">
          <div className="text-center">
            <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-current border-r-transparent"></div>
            <p className="mt-2">Loading map...</p>
          </div>
        </div>
      )}
    </div>
  )
}
