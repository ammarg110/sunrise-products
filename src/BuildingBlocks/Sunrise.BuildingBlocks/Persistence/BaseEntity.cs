namespace Sunrise.BuildingBlocks.Persistence;

public abstract class BaseEntity
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public DateTimeOffset CreatedOnUtc { get; set; } = DateTimeOffset.UtcNow;
    public DateTimeOffset? ModifiedOnUtc { get; set; }
}
