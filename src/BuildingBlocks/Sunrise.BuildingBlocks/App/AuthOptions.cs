namespace Sunrise.BuildingBlocks.App;

public sealed class AuthOptions
{
    public const string SectionName = "Authentication";
    public string Authority { get; set; } = string.Empty;
    public string Audience { get; set; } = string.Empty;
    public string[] ValidIssuers { get; set; } = Array.Empty<string>();
    public string[] RequiredScopes { get; set; } = Array.Empty<string>();
}
