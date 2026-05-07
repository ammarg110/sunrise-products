using Sunrise.BuildingBlocks.Persistence;

namespace PaymentService.Models;

public sealed class PaymentTransaction : BaseEntity
{

    public Guid OrderId { get; set; }
    public string Provider { get; set; } = "Razorpay";
    public string PaymentReference { get; set; } = string.Empty;
    public decimal Amount { get; set; }
    public string Currency { get; set; } = "INR";
    public string PaymentStatus { get; set; } = "Authorized";

}
