using System;

namespace CurrencyConverter.Api.Exceptions
{
    public class UnsupportedCurrencyException : Exception
    {
        public UnsupportedCurrencyException(string message) : base(message) { }
    }
}
