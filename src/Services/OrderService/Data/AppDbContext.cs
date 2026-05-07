using Microsoft.EntityFrameworkCore;
using OrderService.Models;

namespace OrderService.Data;

public sealed class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

    public DbSet<Order> Orders => Set<Order>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

            modelBuilder.Entity<Order>().HasData(
                new Order { Id = Guid.Parse("60000000-0000-0000-0000-000000000001"), OrderNumber = "SO-1001", CustomerId = "entra-user-1", OrderTotal = 45.50m, Currency = "INR", Status = "PendingPayment" }
            );

    }
}
