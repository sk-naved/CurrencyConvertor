using System;
using System.Collections.Generic;
using System.Threading;
using System.Threading.Tasks;
using CurrencyConverter.Api.Exceptions;
using CurrencyConverter.Api.Models;
using CurrencyConverter.Api.Services;
using Moq;
using Xunit;

namespace CurrencyConverter.Tests
{
    public class CurrencyConverterServiceTests
    {
        private readonly Mock<IExchangeRateProvider> _providerMock;
        private readonly Mock<IExchangeRateProviderFactory> _factoryMock;
        private readonly CurrencyConverterService _service;

        public CurrencyConverterServiceTests()
        {
            _providerMock = new Mock<IExchangeRateProvider>();
            _factoryMock = new Mock<IExchangeRateProviderFactory>();
            _factoryMock.Setup(f => f.GetProvider("Default")).Returns(_providerMock.Object);
            _service = new CurrencyConverterService(_factoryMock.Object);
        }

        [Fact]
        public async Task ConvertAsync_ThrowsUnsupportedCurrencyException_ForExcludedBase()
        {
            await Assert.ThrowsAsync<UnsupportedCurrencyException>(() => _service.ConvertAsync("TRY", "USD", 100));
        }

        [Fact]
        public async Task ConvertAsync_ThrowsUnsupportedCurrencyException_ForExcludedTarget()
        {
            await Assert.ThrowsAsync<UnsupportedCurrencyException>(() => _service.ConvertAsync("EUR", "PLN", 100));
        }

        [Fact]
        public async Task ConvertAsync_SameCurrency_ReturnsOriginalAmountAndRate1()
        {
            var result = await _service.ConvertAsync("EUR", "EUR", 150);

            Assert.Equal(150, result.Amount);
            Assert.Equal(150, result.ConvertedAmount);
            Assert.Equal(1m, result.Rate);
        }

        [Fact]
        public async Task ConvertAsync_ValidCurrencies_ReturnsConvertedAmount()
        {
            _providerMock.Setup(p => p.GetLatestRatesAsync("EUR", It.IsAny<CancellationToken>()))
                .ReturnsAsync(new ExchangeRatesDto
                {
                    Base = "EUR",
                    Amount = 1,
                    Rates = new Dictionary<string, decimal> { { "USD", 1.1m } }
                });

            var result = await _service.ConvertAsync("EUR", "USD", 100);

            Assert.Equal("EUR", result.From);
            Assert.Equal("USD", result.To);
            Assert.Equal(100, result.Amount);
            Assert.Equal(110, result.ConvertedAmount);
            Assert.Equal(1.1m, result.Rate);
        }

        [Fact]
        public async Task GetHistoricalRatesPaginatedAsync_PaginatesCorrectly()
        {
            var ratesDto = new HistoricalRatesDto
            {
                Base = "EUR",
                Rates = new Dictionary<string, Dictionary<string, decimal>>()
            };

            for (int i = 1; i <= 25; i++)
            {
                ratesDto.Rates.Add($"2023-01-{i:D2}", new Dictionary<string, decimal>());
            }

            _providerMock.Setup(p => p.GetHistoricalRatesAsync(It.IsAny<string>(), It.IsAny<DateTime>(), It.IsAny<DateTime>(), It.IsAny<CancellationToken>()))
                .ReturnsAsync(ratesDto);

            var page1 = await _service.GetHistoricalRatesPaginatedAsync("EUR", DateTime.UtcNow.AddDays(-30), DateTime.UtcNow, 1, 10);
            
            Assert.Equal(10, page1.Data.Count);
            Assert.Equal(3, page1.TotalPages);
            Assert.Equal(25, page1.TotalRecords);
            
            var page3 = await _service.GetHistoricalRatesPaginatedAsync("EUR", DateTime.UtcNow.AddDays(-30), DateTime.UtcNow, 3, 10);
            Assert.Equal(5, page3.Data.Count);
        }
    }
}
