using System.Text.Json;
using Azure.Messaging.ServiceBus;
using Microsoft.Extensions.Options;
using Sunrise.BuildingBlocks.App;

namespace Sunrise.BuildingBlocks.Eventing;

public sealed class ServiceBusEventPublisher : IEventPublisher
{
    private readonly ServiceBusClient _client;
    private readonly ServiceBusOptions _options;

    public ServiceBusEventPublisher(IOptions<ServiceBusOptions> options)
    {
        _options = options.Value;
        _client = new ServiceBusClient(_options.ConnectionString);
    }

    public async Task PublishAsync<T>(string eventType, T payload, CancellationToken cancellationToken = default)
    {
        var sender = _client.CreateSender(_options.TopicName);
        var envelope = new IntegrationEventEnvelope
        {
            EventType = eventType,
            Payload = payload
        };

        var body = JsonSerializer.Serialize(envelope);
        var message = new ServiceBusMessage(body)
        {
            ContentType = "application/json",
            Subject = eventType,
            MessageId = envelope.Id
        };

        await sender.SendMessageAsync(message, cancellationToken);
    }
}
