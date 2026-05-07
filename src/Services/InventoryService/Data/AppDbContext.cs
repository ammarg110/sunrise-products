using Microsoft.EntityFrameworkCore;
using InventoryService.Models;

namespace InventoryService.Data;

public sealed class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

    public DbSet<InventoryItem> InventoryItems => Set<InventoryItem>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

            modelBuilder.Entity<InventoryItem>().HasData(
                new InventoryItem { Id = Guid.Parse("40000000-0000-0000-0000-000000000001"), ProductId = Guid.Parse("20000000-0000-0000-0000-000000000001"), Sku = "BX-1KG-WIN", AvailableQuantity = 250, ReservedQuantity = 10, ReorderLevel = 50 },
                new InventoryItem { Id = Guid.Parse("40000000-0000-0000-0000-000000000002"), ProductId = Guid.Parse("20000000-0000-0000-0000-000000000002"), Sku = "BX-BROWN-SGL", AvailableQuantity = 800, ReservedQuantity = 20, ReorderLevel = 100 }
            );

    }
}
