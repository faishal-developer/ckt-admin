import {
  geoMercator,
  geoPath,
  GeoProjection,
  GeoGeometryObjects,
  GeoPermissibleObjects,
  GeoPath,
  ExtendedFeature,
  ExtendedFeatureCollection,
} from "d3-geo";
import bangladeshGeoData from "@/data/bangladesh-districts.json";

export interface GeoDistrictProperties {
  ADM2_EN: string;
  ADM1_EN: string;
  ADM2_PCODE?: string;
  ADM1_PCODE?: string;
  [key: string]: unknown;
}

export type GeoDistrictFeature = ExtendedFeature<GeoGeometryObjects, GeoDistrictProperties>;

export type GeoDistrictCollection = ExtendedFeatureCollection<GeoDistrictFeature>;

export const BANGLADESH_GEOJSON = bangladeshGeoData as unknown as GeoDistrictCollection;

export const normalizeDivisionId = (adm1: string): string => {
  const lower = adm1.toLowerCase().trim();
  if (lower.includes("chittagong") || lower.includes("chattogram")) return "div-chattogram";
  if (lower.includes("barisal") || lower.includes("barishal")) return "div-barishal";
  if (lower.includes("dhaka")) return "div-dhaka";
  if (lower.includes("rajshahi")) return "div-rajshahi";
  if (lower.includes("khulna")) return "div-khulna";
  if (lower.includes("sylhet")) return "div-sylhet";
  if (lower.includes("rangpur")) return "div-rangpur";
  if (lower.includes("mymensingh")) return "div-mymensingh";
  return `div-${lower.replace(/[^a-z0-9]/g, "")}`;
};

export const normalizeDistrictId = (adm2: string): string => {
  const lower = adm2.toLowerCase().trim();
  if (lower.includes("chittagong") || lower.includes("chattogram")) return "dist-chattogram";
  if (lower.includes("barisal") || lower.includes("barishal")) return "dist-barishal";
  if (lower.includes("bogra") || lower.includes("bogura")) return "dist-bogura";
  if (lower.includes("comilla") || lower.includes("cumilla")) return "dist-cumilla";
  if (lower.includes("brahamanbaria") || lower.includes("brahmanbaria")) return "dist-brahmanbaria";
  if (lower.includes("cox") || lower.includes("bazar")) return "dist-coxsbazar";
  if (lower.includes("moulvibazar") || lower.includes("moulvi")) return "dist-moulvibazar";
  if (lower.includes("jessore") || lower.includes("jashore")) return "dist-jashore";
  return `dist-${lower.replace(/[^a-z0-9]/g, "")}`;
};

// Visual centroids manual adjustments so pins sit safely within mainland landmass
export const MANUAL_CENTROID_OFFSETS: Record<string, [number, number]> = {
  "div-barishal": [-2, -8],
  "div-chattogram": [-8, -12],
  "div-khulna": [0, -10],
  "dist-bhola": [2, -2],
  "dist-patuakhali": [0, -6],
  "dist-coxsbazar": [-4, -8],
  "dist-chattogram": [-4, -6],
};

export interface RegionMetricInfo {
  id: string;
  name: string;
  divisionId: string;
  divisionName: string;
  orderCount: number;
  percentage: number;
  centroid: [number, number];
  isDivision: boolean;
}

export const getDivisionFeatures = (divisionId: string): GeoDistrictCollection => {
  const features = BANGLADESH_GEOJSON.features.filter(
    (f) => normalizeDivisionId(String(f.properties?.ADM1_EN ?? "")) === divisionId
  );
  return {
    type: "FeatureCollection",
    features,
  };
};

export type MapPathGenerator = GeoPath<unknown, GeoPermissibleObjects>;

export const getMapProjection = (
  selectedDivisionId: string | null,
  zoomLevel: number = 1
): {
  projection: GeoProjection;
  pathGenerator: MapPathGenerator;
} => {
  let targetCollection: GeoDistrictCollection = BANGLADESH_GEOJSON;

  if (selectedDivisionId) {
    const divCollection = getDivisionFeatures(selectedDivisionId);
    if (divCollection.features.length > 0) {
      targetCollection = divCollection;
    }
  }

  // Calculate inner boundaries with margins
  const margin = selectedDivisionId ? 45 : 24;
  const extentBounds: [[number, number], [number, number]] = [
    [margin, margin],
    [500 - margin, 597 - margin],
  ];

  const projection = geoMercator().fitExtent(extentBounds, targetCollection);

  // Apply manual zoom modifier if user zooms with controls
  if (zoomLevel !== 1) {
    const scale = projection.scale();
    projection.scale(scale * zoomLevel);
  }

  const pathGenerator = geoPath<unknown, GeoPermissibleObjects>().projection(projection);

  return { projection, pathGenerator };
};
