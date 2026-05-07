using Microsoft.EntityFrameworkCore;
using ShippingService.Models;

namespace ShippingService.Data;

public sealed class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

    public DbSet<Shipment> Shipments => Set<Shipment>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

            modelBuilder.Entity<Shipment>().HasData(
                new Shipment { Id = Guid.Parse("70000000-0000-0000-0000-000000000001"), OrderId = Guid.Parse("60000000-0000-0000-0000-000000000001"), Carrier = "Blue Dart", TrackingNumber = "BD123456789", ShippingStatus = "Pending", DeliveryAddress = "Mumbai, India" }
            );

    }
}
