using System;
using System.Threading;
using System.Threading.Tasks;
using CurrencyConverter.Api.Models;
using Microsoft.Extensions.Caching.Memory;

namespace CurrencyConverter.Api.Services.Providers
{
    public class CachedExchangeRateProvider : IExchangeRateProvider
    {
        private readonly IExchangeRateProvider _inner;
        private readonly IMemoryCache _cache;
        private readonly TimeSpan _cacheDuration = TimeSpan.FromMinutes(60);

        public CachedExchangeRateProvider(IExchangeRateProvider inner, IMemoryCache cache)
        {
            _inner = inner;
            _cache = cache;
        }

        public async Task<ExchangeRatesDto> GetLatestRatesAsync(string baseCurrency, CancellationToken cancellationToken = default)
        {
            var cacheKey = $"LatestRates_{baseCurrency.ToUpperInvariant()}";
            return await _cache.GetOrCreateAsync(cacheKey, async entry =>
            {
                entry.AbsoluteExpirationRelativeToNow = _cacheDuration;
                return await _inner.GetLatestRatesAsync(baseCurrency, cancellationToken);
            });
        }

        public async Task<HistoricalRatesDto> GetHistoricalRatesAsync(string baseCurrency, DateTime startDate, DateTime endDate, CancellationToken cancellationToken = default)
        {
            var cacheKey = $"HistoricalRates_{baseCurrency.ToUpperInvariant()}_{startDate:yyyyMMdd}_{endDate:yyyyMMdd}";
            return await _cache.GetOrCreateAsync(cacheKey, async entry =>
            {
                entry.AbsoluteExpirationRelativeToNow = _cacheDuration;
                return await _inner.GetHistoricalRatesAsync(baseCurrency, startDate, endDate, cancellationToken);
            });
        }
    }
}
