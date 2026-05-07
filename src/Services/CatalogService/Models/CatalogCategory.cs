using Sunrise.BuildingBlocks.Persistence;

namespace CatalogService.Models;

public sealed class CatalogCategory : BaseEntity
{

    public string Code { get; set; } = string.Empty;
    public string DisplayName { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public string HeroImageUrl { get; set; } = string.Empty;
    public int SortOrder { get; set; }

}
