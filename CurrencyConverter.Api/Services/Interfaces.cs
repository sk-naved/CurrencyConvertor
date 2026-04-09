using System;
using System.Threading;
using System.Threading.Tasks;
using CurrencyConverter.Api.Models;

namespace CurrencyConverter.Api.Services
{
    public interface IExchangeRateProvider
    {
        Task<ExchangeRatesDto> GetLatestRatesAsync(string baseCurrency, CancellationToken cancellationToken = default);
        Task<HistoricalRatesDto> GetHistoricalRatesAsync(string baseCurrency, DateTime startDate, DateTime endDate, CancellationToken cancellationToken = default);
    }
    
    public interface IExchangeRateProviderFactory
    {
        IExchangeRateProvider GetProvider(string providerName = "Default");
    }

    public interface ICurrencyConverterService
    {
        Task<ExchangeRatesDto> GetLatestRatesAsync(string baseCurrency, CancellationToken cancellationToken = default);
        Task<ConversionResponse> ConvertAsync(string from, string to, decimal amount, CancellationToken cancellationToken = default);
        Task<PaginatedHistoricalRatesDto> GetHistoricalRatesPaginatedAsync(string baseCurrency, DateTime startDate, DateTime endDate, int page, int pageSize, CancellationToken cancellationToken = default);
    }
}
