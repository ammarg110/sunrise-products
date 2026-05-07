using Sunrise.BuildingBlocks.Persistence;

namespace ProductService.Models;

public sealed class Product : BaseEntity
{

    public string Sku { get; set; } = string.Empty;
    public string Name { get; set; } = string.Empty;
    public string CategoryCode { get; set; } = string.Empty;
    public decimal Price { get; set; }
    public string Currency { get; set; } = "INR";
    public string ImageUrl { get; set; } = string.Empty;
    public bool IsFeatured { get; set; }
    public bool IsActive { get; set; } = true;
    public string Description { get; set; } = string.Empty;

}
