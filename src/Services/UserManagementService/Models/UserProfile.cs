using Sunrise.BuildingBlocks.Persistence;

namespace UserManagementService.Models;

public sealed class UserProfile : BaseEntity
{

    public string ExternalIdentityId { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string DisplayName { get; set; } = string.Empty;
    public string Role { get; set; } = "Customer";
    public bool IsPartnerUser { get; set; }

}
