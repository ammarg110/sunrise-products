using Sunrise.BuildingBlocks.Persistence;

namespace InventoryService.Models;

public sealed class InventoryItem : BaseEntity
{

    public Guid ProductId { get; set; }
    public string Sku { get; set; } = string.Empty;
    public int AvailableQuantity { get; set; }
    public int ReservedQuantity { get; set; }
    public int ReorderLevel { get; set; } = 25;

}
