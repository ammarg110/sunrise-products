namespace Sunrise.BuildingBlocks.Eventing;

public sealed class IntegrationEventEnvelope
{
    public string Id { get; set; } = Guid.NewGuid().ToString("N");
    public string EventType { get; set; } = string.Empty;
    public DateTimeOffset OccurredOnUtc { get; set; } = DateTimeOffset.UtcNow;
    public string Source { get; set; } = "sunrise-products";
    public object? Payload { get; set; }
}
