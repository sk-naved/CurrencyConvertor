#pragma warning disable CS8618
using System;
using System.Collections.Generic;

namespace CurrencyConverter.Api.Models
{
    public class ExchangeRatesDto
    {
        public decimal Amount { get; set; }
        public string Base { get; set; }
        public string Date { get; set; }
        public Dictionary<string, decimal> Rates { get; set; }
    }

    public class HistoricalRatesDto
    {
        public decimal Amount { get; set; }
        public string Base { get; set; }
        public string Start_Date { get; set; }
        public string End_Date { get; set; }
        public Dictionary<string, Dictionary<string, decimal>> Rates { get; set; }
    }

    public class PaginatedHistoricalRatesDto
    {
        public string Base { get; set; }
        public int Page { get; set; }
        public int TotalPages { get; set; }
        public int TotalRecords { get; set; }
        public List<HistoricalRateRecord> Data { get; set; }
    }

    public class HistoricalRateRecord
    {
        public string Date { get; set; }
        public Dictionary<string, decimal> Rates { get; set; }
    }

    public class ConversionRequest
    {
        public string From { get; set; }
        public string To { get; set; }
        public decimal Amount { get; set; }
    }

    public class ConversionResponse
    {
        public string From { get; set; }
        public string To { get; set; }
        public decimal Amount { get; set; }
        public decimal ConvertedAmount { get; set; }
        public decimal Rate { get; set; }
    }
}
