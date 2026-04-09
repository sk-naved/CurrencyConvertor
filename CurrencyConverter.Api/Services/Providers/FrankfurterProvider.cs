using System;
using System.Net.Http;
using System.Net.Http.Json;
using System.Threading;
using System.Threading.Tasks;
using CurrencyConverter.Api.Models;

namespace CurrencyConverter.Api.Services.Providers
{
    public class FrankfurterProvider : IExchangeRateProvider
    {
        private readonly HttpClient _httpClient;

        public FrankfurterProvider(HttpClient httpClient)
        {
            _httpClient = httpClient;
        }

        public async Task<ExchangeRatesDto> GetLatestRatesAsync(string baseCurrency, CancellationToken cancellationToken = default)
        {
            var url = $"latest?base={baseCurrency.ToUpperInvariant()}";
            var response = await _httpClient.GetFromJsonAsync<ExchangeRatesDto>(url, cancellationToken);
            return response ?? throw new Exception("Failed to deserialize response from Frankfurter API.");
        }

        public async Task<HistoricalRatesDto> GetHistoricalRatesAsync(string baseCurrency, DateTime startDate, DateTime endDate, CancellationToken cancellationToken = default)
        {
            var from = startDate.ToString("yyyy-MM-dd");
            var to = endDate.ToString("yyyy-MM-dd");
            var url = $"{from}..{to}?base={baseCurrency.ToUpperInvariant()}";
            
            var response = await _httpClient.GetFromJsonAsync<HistoricalRatesDto>(url, cancellationToken);
            return response ?? throw new Exception("Failed to deserialize historical response from Frankfurter API.");
        }
    }
}
