using System;
using Microsoft.Extensions.DependencyInjection;

namespace CurrencyConverter.Api.Services
{
    public class ExchangeRateProviderFactory : IExchangeRateProviderFactory
    {
        private readonly IServiceProvider _serviceProvider;

        public ExchangeRateProviderFactory(IServiceProvider serviceProvider)
        {
            _serviceProvider = serviceProvider;
        }

        public IExchangeRateProvider GetProvider(string providerName = "Default")
        {
            return _serviceProvider.GetKeyedService<IExchangeRateProvider>(providerName)
                ?? throw new ArgumentException($"Provider {providerName} is not registered.");
        }
    }
}
