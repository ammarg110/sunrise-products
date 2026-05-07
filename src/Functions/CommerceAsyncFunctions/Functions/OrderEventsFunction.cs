using System.Text.Json;
using Microsoft.Azure.Functions.Worker;
using Microsoft.Extensions.Logging;

namespace CommerceAsyncFunctions.Functions;

public sealed class OrderEventsFunction
{
    private readonly ILogger<OrderEventsFunction> _logger;
    private readonly IHttpClientFactory _httpClientFactory;

    public OrderEventsFunction(ILogger<OrderEventsFunction> logger, IHttpClientFactory httpClientFactory)
    {
        _logger = logger;
        _httpClientFactory = httpClientFactory;
    }

    [Function("OrderEventsFunction")]
    public async Task Run(
        [ServiceBusTrigger("commerce-events", "order-processing", Connection = "ServiceBusConnection")]
        string message)
    {
        _logger.LogInformation("Received integration event: {Message}", message);

        using var doc = JsonDocument.Parse(message);
        var eventType = doc.RootElement.GetProperty("EventType").GetString();

        if (!string.Equals(eventType, "order.created", StringComparison.OrdinalIgnoreCase))
        {
            _logger.LogInformation("Ignoring event type {EventType}", eventType);
            return;
        }

        var payload = doc.RootElement.GetProperty("Payload");
        var orderId = payload.GetProperty("Id").GetGuid();
        var orderNumber = payload.GetProperty("OrderNumber").GetString();

        _logger.LogInformation("Creating downstream actions for order {OrderNumber} / {OrderId}", orderNumber, orderId);

        // Placeholder: call PaymentService / ShippingService / Notification adapters
        // In production, use managed identity, service discovery, and resilient retries.
        await Task.Delay(25);
    }
}
