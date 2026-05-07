using Sunrise.BuildingBlocks.Persistence;

namespace CartService.Models;

public sealed class Cart : BaseEntity
{

    public string CustomerId { get; set; } = string.Empty;
    public string Currency { get; set; } = "INR";
    public decimal GrandTotal { get; set; }
    public string Status { get; set; } = "Open";

}
