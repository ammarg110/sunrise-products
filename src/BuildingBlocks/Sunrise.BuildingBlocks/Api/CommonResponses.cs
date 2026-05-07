namespace Sunrise.BuildingBlocks.Api;

public sealed record PagedResult<T>(IReadOnlyCollection<T> Items, int TotalCount);
