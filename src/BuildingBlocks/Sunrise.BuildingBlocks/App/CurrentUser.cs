using System.Security.Claims;

namespace Sunrise.BuildingBlocks.App;

public interface ICurrentUser
{
    string? Id { get; }
    string? Email { get; }
    string? Name { get; }
}

public sealed class CurrentUser : ICurrentUser
{
    private readonly IHttpContextAccessor _httpContextAccessor;
    public CurrentUser(IHttpContextAccessor httpContextAccessor) => _httpContextAccessor = httpContextAccessor;

    public string? Id => User?.FindFirstValue("oid") ?? User?.FindFirstValue(ClaimTypes.NameIdentifier);
    public string? Email => User?.FindFirstValue(ClaimTypes.Email) ?? User?.FindFirstValue("emails");
    public string? Name => User?.Identity?.Name ?? User?.FindFirstValue("name");

    private ClaimsPrincipal? User => _httpContextAccessor.HttpContext?.User;
}
