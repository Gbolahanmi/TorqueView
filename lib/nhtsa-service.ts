const NHTSA_BASE_URL = "https://vpic.nhtsa.dot.gov/api/vehicles";

export interface Make {
  Make_ID: number;
  Make_Name: string;
}

export interface Model {
  Model_ID: number;
  Model_Name: string;
  Model_Year?: number;
}

export interface VehicleType {
  VehicleTypeId: number;
  VehicleName: string;
}

/**
 * Fetch all car manufacturers
 */
export async function getAllMakes(): Promise<Make[]> {
  try {
    const response = await fetch(`${NHTSA_BASE_URL}/GetAllMakes?format=json`);
    if (!response.ok) throw new Error("Failed to fetch makes");
    const data = await response.json();
    return data.Results || [];
  } catch (error) {
    console.error("Error fetching makes:", error);
    return [];
  }
}

/**
 * Fetch all models for a specific manufacturer
 * @param make - The manufacturer name (e.g., 'Honda', 'Toyota')
 */
export async function getModelsForMake(make: string): Promise<Model[]> {
  try {
    const response = await fetch(
      `${NHTSA_BASE_URL}/GetModelsForMake/${make}?format=json`,
    );
    if (!response.ok) throw new Error(`Failed to fetch models for ${make}`);
    const data = await response.json();
    return data.Results || [];
  } catch (error) {
    console.error(`Error fetching models for ${make}:`, error);
    return [];
  }
}

/**
 * Fetch models for a specific manufacturer and year
 * @param make - The manufacturer name
 * @param year - The model year
 */
export async function getModelsForMakeYear(
  make: string,
  year: number,
): Promise<Model[]> {
  try {
    const response = await fetch(
      `${NHTSA_BASE_URL}/GetModelsForMakeYear/make/${make}/modelyear/${year}?format=json`,
    );
    if (!response.ok)
      throw new Error(`Failed to fetch models for ${make} ${year}`);
    const data = await response.json();
    return data.Results || [];
  } catch (error) {
    console.error(`Error fetching models for ${make} ${year}:`, error);
    return [];
  }
}

/**
 * Fetch vehicle types for a specific manufacturer
 * @param make - The manufacturer name
 */
export async function getVehicleTypesForMake(
  make: string,
): Promise<VehicleType[]> {
  try {
    const response = await fetch(
      `${NHTSA_BASE_URL}/GetVehicleTypesForMake/${make}?format=json`,
    );
    const data = await response.json();
    return data.Results || [];
  } catch (error) {
    console.error(`Error fetching vehicle types for ${make}:`, error);
    return [];
  }
}

/**
 * Decode a VIN to get detailed vehicle information
 * @param vin - The Vehicle Identification Number
 * @param year - Optional model year for more accurate decoding
 */
export async function decodeVIN(
  vin: string,
  year?: number,
): Promise<Record<string, any>> {
  try {
    const url = year
      ? `${NHTSA_BASE_URL}/DecodeVin/${vin}?format=json&modelyear=${year}`
      : `${NHTSA_BASE_URL}/DecodeVin/${vin}?format=json`;

    const response = await fetch(url);
    if (!response.ok) throw new Error(`Failed to decode VIN: ${vin}`);
    const data = await response.json();
    return data.Results?.[0] || {};
  } catch (error) {
    console.error(`Error decoding VIN ${vin}:`, error);
    return {};
  }
}
