namespace Sunrise.BuildingBlocks.App;

public sealed class ServiceBusOptions
{
    public const string SectionName = "ServiceBus";
    public string ConnectionString { get; set; } = string.Empty;
    public string TopicName { get; set; } = "commerce-events";
}
