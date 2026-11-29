// Base URL of the Route API, read from the .env file
export const API_URL = process.env.PUBLIC_URL;

// The cart uses version 2 of the API (.../api/v2 instead of .../api/v1)
export const API_URL_V2 = process.env.PUBLIC_URL?.replace("/v1", "/v2");
