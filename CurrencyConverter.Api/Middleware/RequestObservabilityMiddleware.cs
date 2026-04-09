using System.Diagnostics;
using System.Security.Claims;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Http;
using Serilog.Context;

namespace CurrencyConverter.Api.Middleware
{
    public class RequestObservabilityMiddleware
    {
        private readonly RequestDelegate _next;

        public RequestObservabilityMiddleware(RequestDelegate next)
        {
            _next = next;
        }

        public async Task InvokeAsync(HttpContext context)
        {
            var sw = Stopwatch.StartNew();

            var clientIp = context.Connection.RemoteIpAddress?.ToString() ?? "unknown";
            var clientId = context.User.FindFirst(ClaimTypes.NameIdentifier)?.Value ?? "anonymous";
            var method = context.Request.Method;
            var endpoint = context.Request.Path;

            using (LogContext.PushProperty("ClientIp", clientIp))
            using (LogContext.PushProperty("ClientId", clientId))
            using (LogContext.PushProperty("HttpMethod", method))
            using (LogContext.PushProperty("Endpoint", endpoint))
            {
                await _next(context);
                
                sw.Stop();
                using (LogContext.PushProperty("StatusCode", context.Response.StatusCode))
                using (LogContext.PushProperty("ResponseTimeMs", sw.ElapsedMilliseconds))
                {
                    // By placing next inside this block, things down the pipeline are enriched.
                }
            }
        }
    }
}
