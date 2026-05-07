using Sunrise.BuildingBlocks.Persistence;

namespace OrderService.Models;

public sealed class Order : BaseEntity
{

    public string OrderNumber { get; set; } = string.Empty;
    public string CustomerId { get; set; } = string.Empty;
    public decimal OrderTotal { get; set; }
    public string Currency { get; set; } = "INR";
    public string Status { get; set; } = "PendingPayment";

}
