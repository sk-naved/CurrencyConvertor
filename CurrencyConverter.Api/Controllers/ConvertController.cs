using System.Threading.Tasks;
using CurrencyConverter.Api.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace CurrencyConverter.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class ConvertController : ControllerBase
    {
        private readonly ICurrencyConverterService _converterService;

        public ConvertController(ICurrencyConverterService converterService)
        {
            _converterService = converterService;
        }

        [HttpGet]
        public async Task<IActionResult> ConvertAmount([FromQuery] string from, [FromQuery] string to, [FromQuery] decimal amount)
        {
            if (string.IsNullOrWhiteSpace(from) || string.IsNullOrWhiteSpace(to) || amount <= 0)
                return BadRequest("Invalid input parameters. 'from', 'to' are required and 'amount' must be greater than 0.");

            var result = await _converterService.ConvertAsync(from, to, amount);
            return Ok(result);
        }
    }
}
