// Phase 12: API client adapter for future Laravel Backend
// Currently a clean boundary so pages can switch from src/data/* to Laravel REST endpoints.

export function getLaravelApiBaseUrl(): string | null {
  return process.env.LARAVEL_API_BASE_URL || null;
}
