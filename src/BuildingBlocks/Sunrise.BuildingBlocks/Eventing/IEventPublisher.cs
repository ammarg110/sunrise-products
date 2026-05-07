namespace Sunrise.BuildingBlocks.Eventing;

public interface IEventPublisher
{
    Task PublishAsync<T>(string eventType, T payload, CancellationToken cancellationToken = default);
}
