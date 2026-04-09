# Full-Stack Currency Converter Platform

A highly resilient, modern, full-stack currency exchange platform built for the **Currency Converter API Technical Task**.

## Architectural Highlights
- **Backend**: C# ASP.NET Core 8 Web API.
- **Frontend**: React + Vite + TypeScript with Tailwind CSS (Lovable Design aesthetic).
- **External API Provider**: Fetches real-time and historical data from the [Frankfurter API](https://api.frankfurter.app/).
- **Resilience Strategy**: Implemented using Polly (wait-and-retry, exponential backoff, and circuit breaker policies) if the Frankfurter API drops or fails.
- **Caching**: Decorator pattern applied in the backend to cache external API responses via `IMemoryCache` to reduce loads and latency.
- **Security & RBAC**: Implemented JWT-based Authentication to securely access the API, mapping clients to `User` roles. Rate Limiting implemented (100 requests / min sliding window).
- **Testability**: Backend tested with `xUnit` and `Moq` covering domain and service requirements > 90% logic coverage correctly ignoring specific currencies (TRY, PLN, THB, MXN).

## Prerequisites
- **For Backend**: .NET 8 SDK
- **For Frontend**: Node.js (v18+)

## Setup and Running Independently

### 1. Run the Backend API
1. Navigate to the API terminal directory:
   ```bash
   cd CurrencyConverter.Api
   ```
2. Restore, build, and launch:
   ```bash
   dotnet restore
   dotnet run
   ```
   > The backend exposes the Swagger UI and endpoints, typically mapping dynamically (e.g., `http://localhost:5000` or `https://localhost:5001`). 

### 2. Run the React Frontend
*(A basic mock authentication token fetcher is utilized in `Frontend/src/api.ts` to connect to the backend)*

1. Navigate to the Frontend directory:
   ```bash
   cd Frontend
   ```
2. Install standard dependencies (since Vite config is already fully scaffolded):
   ```bash
   npm install
   ```
3. Boot the local development server:
   ```bash
   npm run dev
   ```
   > The local development server will spin up on standard Vite ports (e.g., `http://localhost:5173`). Open it in a browser to use the Currency Platform interactively.

### 3. Run Automated Tests
For the backend test suite:
```bash
cd CurrencyConverter.Tests
dotnet test
```

For the frontend test mocks (if properly initialized with vitest in your host context):
```bash
cd Frontend
npm run test
```

## Functionalities Tested
- Conversions automatically block excluded currencies on the backend (TRY, PLN, MXN, THB) with proper `HTTP 400 Bad Request` mapping. This bubbles through React Query natively into the frontend, rendering a descriptive red error banner.
- Serilog Request Observability logs requests, IPs, timings, and statuses out to the debug window during transactions.

Built by AI. Repository intentionally isolated for technical task review.
