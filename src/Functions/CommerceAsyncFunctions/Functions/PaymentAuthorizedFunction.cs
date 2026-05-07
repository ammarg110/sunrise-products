using System.Text.Json;
using Microsoft.Azure.Functions.Worker;
using Microsoft.Extensions.Logging;

namespace CommerceAsyncFunctions.Functions;

public sealed class PaymentAuthorizedFunction
{
    private readonly ILogger<PaymentAuthorizedFunction> _logger;

    public PaymentAuthorizedFunction(ILogger<PaymentAuthorizedFunction> logger)
    {
        _logger = logger;
    }

    [Function("PaymentAuthorizedFunction")]
    public async Task Run(
        [ServiceBusTrigger("commerce-events", "payment-processing", Connection = "ServiceBusConnection")]
        string message)
    {
        using var doc = JsonDocument.Parse(message);
        var eventType = doc.RootElement.GetProperty("EventType").GetString();

        if (!string.Equals(eventType, "payment.created", StringComparison.OrdinalIgnoreCase))
        {
            return;
        }

        _logger.LogInformation("Payment event processed: {Message}", message);

        // Placeholder for inventory reservation, invoice generation, and customer notifications
        await Task.Delay(25);
    }
}
