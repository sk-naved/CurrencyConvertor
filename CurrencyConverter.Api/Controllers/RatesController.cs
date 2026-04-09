using System;
using System.Threading.Tasks;
using CurrencyConverter.Api.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace CurrencyConverter.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class RatesController : ControllerBase
    {
        private readonly ICurrencyConverterService _converterService;

        public RatesController(ICurrencyConverterService converterService)
        {
            _converterService = converterService;
        }

        [HttpGet("latest")]
        public async Task<IActionResult> GetLatest([FromQuery] string baseCurrency = "EUR")
        {
            var result = await _converterService.GetLatestRatesAsync(baseCurrency);
            return Ok(result);
        }

        [HttpGet("historical")]
        public async Task<IActionResult> GetHistorical([FromQuery] string baseCurrency = "EUR", [FromQuery] DateTime? startDate = null, [FromQuery] DateTime? endDate = null, [FromQuery] int page = 1, [FromQuery] int pageSize = 10)
        {
            var start = startDate ?? DateTime.UtcNow.AddMonths(-1);
            var end = endDate ?? DateTime.UtcNow;

            var result = await _converterService.GetHistoricalRatesPaginatedAsync(baseCurrency, start, end, page, pageSize);
            return Ok(result);
        }
    }
}
