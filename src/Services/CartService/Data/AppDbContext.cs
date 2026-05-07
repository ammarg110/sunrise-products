using Microsoft.EntityFrameworkCore;
using CartService.Models;

namespace CartService.Data;

public sealed class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

    public DbSet<Cart> Carts => Set<Cart>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

            modelBuilder.Entity<Cart>().HasData(
                new Cart { Id = Guid.Parse("50000000-0000-0000-0000-000000000001"), CustomerId = "entra-user-1", Currency = "INR", GrandTotal = 32.50m, Status = "Open" }
            );

    }
}
