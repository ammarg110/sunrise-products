using Sunrise.BuildingBlocks.Persistence;

namespace ShippingService.Models;

public sealed class Shipment : BaseEntity
{

    public Guid OrderId { get; set; }
    public string Carrier { get; set; } = string.Empty;
    public string TrackingNumber { get; set; } = string.Empty;
    public string ShippingStatus { get; set; } = "Pending";
    public string DeliveryAddress { get; set; } = string.Empty;

}
