using Microsoft.EntityFrameworkCore;
using ProductService.Models;

namespace ProductService.Data;

public sealed class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

    public DbSet<Product> Products => Set<Product>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

            modelBuilder.Entity<Product>().HasData(
                new Product { Id = Guid.Parse("20000000-0000-0000-0000-000000000001"), Sku = "BX-1KG-WIN", Name = "1 KG Window Cake Box", CategoryCode = "CAKE_BOX", Price = 17, Currency = "INR", ImageUrl = "/assets/products/1kg-box.jpg", IsFeatured = true, Description = "Sturdy premium cake box ideal for 1 KG cakes." },
                new Product { Id = Guid.Parse("20000000-0000-0000-0000-000000000002"), Sku = "BX-BROWN-SGL", Name = "Single Brownie Window Box", CategoryCode = "BROWNIE_BOX", Price = 5.50m, Currency = "INR", ImageUrl = "/assets/products/brownie-box.jpg", IsFeatured = true, Description = "Compact, premium brownie box with transparent window." },
                new Product { Id = Guid.Parse("20000000-0000-0000-0000-000000000003"), Sku = "BX-CUP-1", Name = "Single Cupcake Box", CategoryCode = "CUPCAKE_BOX", Price = 10.50m, Currency = "INR", ImageUrl = "/assets/products/cupcake-box.jpg", IsFeatured = true, Description = "Elegant single cupcake presentation box." }
            );

    }
}
