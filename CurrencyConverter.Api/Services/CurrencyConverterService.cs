using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using CurrencyConverter.Api.Exceptions;
using CurrencyConverter.Api.Models;

namespace CurrencyConverter.Api.Services
{
    public class CurrencyConverterService : ICurrencyConverterService
    {
        private readonly IExchangeRateProvider _exchangeRateProvider;
        private readonly string[] _excludedCurrencies = { "TRY", "PLN", "THB", "MXN" };

        public CurrencyConverterService(IExchangeRateProviderFactory providerFactory)
        {
            _exchangeRateProvider = providerFactory.GetProvider("Default");
        }

        public async Task<ExchangeRatesDto> GetLatestRatesAsync(string baseCurrency, CancellationToken cancellationToken = default)
        {
            ValidateCurrency(baseCurrency);
            return await _exchangeRateProvider.GetLatestRatesAsync(baseCurrency, cancellationToken);
        }

        public async Task<ConversionResponse> ConvertAsync(string from, string to, decimal amount, CancellationToken cancellationToken = default)
        {
            ValidateCurrency(from);
            ValidateCurrency(to);

            if (from.Equals(to, StringComparison.OrdinalIgnoreCase))
            {
                return new ConversionResponse
                {
                    From = from.ToUpperInvariant(),
                    To = to.ToUpperInvariant(),
                    Amount = amount,
                    Rate = 1.0m,
                    ConvertedAmount = Math.Round(amount, 4)
                };
            }

            var ratesResponse = await _exchangeRateProvider.GetLatestRatesAsync(from, cancellationToken);

            if (ratesResponse.Rates == null || !ratesResponse.Rates.TryGetValue(to.ToUpperInvariant(), out var rate))
            {
                throw new Exception($"Rate not found for currency {to}");
            }

            return new ConversionResponse
            {
                From = from.ToUpperInvariant(),
                To = to.ToUpperInvariant(),
                Amount = amount,
                Rate = rate,
                ConvertedAmount = Math.Round(amount * rate, 4)
            };
        }

        public async Task<PaginatedHistoricalRatesDto> GetHistoricalRatesPaginatedAsync(string baseCurrency, DateTime startDate, DateTime endDate, int page, int pageSize, CancellationToken cancellationToken = default)
        {
            ValidateCurrency(baseCurrency);
            var rawData = await _exchangeRateProvider.GetHistoricalRatesAsync(baseCurrency, startDate, endDate, cancellationToken);
            
            var allRecords = rawData.Rates != null 
                ? rawData.Rates
                    .Select(kvp => new HistoricalRateRecord
                    {
                        Date = kvp.Key,
                        Rates = kvp.Value
                    })
                    .OrderByDescending(r => r.Date)
                    .ToList()
                : new List<HistoricalRateRecord>();

            var totalRecords = allRecords.Count;
            var totalPages = (int)Math.Ceiling(totalRecords / (double)pageSize);
            
            var pagedData = allRecords
                .Skip((page - 1) * pageSize)
                .Take(pageSize)
                .ToList();

            return new PaginatedHistoricalRatesDto
            {
                Base = rawData.Base ?? baseCurrency.ToUpperInvariant(),
                Page = page,
                TotalPages = totalPages,
                TotalRecords = totalRecords,
                Data = pagedData
            };
        }

        private void ValidateCurrency(string currency)
        {
            if (string.IsNullOrWhiteSpace(currency))
                throw new ArgumentException("Currency cannot be empty.");

            if (_excludedCurrencies.Contains(currency.ToUpperInvariant()))
            {
                throw new UnsupportedCurrencyException($"Currency '{currency.ToUpperInvariant()}' is not supported.");
            }
        }
    }
}
