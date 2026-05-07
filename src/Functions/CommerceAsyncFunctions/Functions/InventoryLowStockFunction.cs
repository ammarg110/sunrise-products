using System.Text.Json;
using Microsoft.Azure.Functions.Worker;
using Microsoft.Extensions.Logging;

namespace CommerceAsyncFunctions.Functions;

public sealed class InventoryLowStockFunction
{
    private readonly ILogger<InventoryLowStockFunction> _logger;

    public InventoryLowStockFunction(ILogger<InventoryLowStockFunction> logger)
    {
        _logger = logger;
    }

    [Function("InventoryLowStockFunction")]
    public async Task Run(
        [ServiceBusTrigger("commerce-events", "inventory-monitoring", Connection = "ServiceBusConnection")]
        string message)
    {
        using var doc = JsonDocument.Parse(message);
        var eventType = doc.RootElement.GetProperty("EventType").GetString();

        if (!string.Equals(eventType, "inventory.item.created", StringComparison.OrdinalIgnoreCase))
        {
            return;
        }

        _logger.LogInformation("Inventory event received: {Message}", message);
        await Task.Delay(25);
    }
}
