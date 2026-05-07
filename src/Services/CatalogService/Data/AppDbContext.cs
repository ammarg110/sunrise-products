using Microsoft.EntityFrameworkCore;
using CatalogService.Models;

namespace CatalogService.Data;

public sealed class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

    public DbSet<CatalogCategory> CatalogCategories => Set<CatalogCategory>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

            modelBuilder.Entity<CatalogCategory>().HasData(
                new CatalogCategory { Id = Guid.Parse("30000000-0000-0000-0000-000000000001"), Code = "CAKE_BOX", DisplayName = "Cake Boxes", Description = "Original and tall cake boxes for all occasions", HeroImageUrl = "/assets/categories/cake-boxes.jpg", SortOrder = 1 },
                new CatalogCategory { Id = Guid.Parse("30000000-0000-0000-0000-000000000002"), Code = "BROWNIE_BOX", DisplayName = "Brownie Boxes", Description = "Single and multi-piece brownie boxes", HeroImageUrl = "/assets/categories/brownie.jpg", SortOrder = 2 },
                new CatalogCategory { Id = Guid.Parse("30000000-0000-0000-0000-000000000003"), Code = "CUPCAKE_BOX", DisplayName = "Cupcake Boxes", Description = "Premium cupcake packaging", HeroImageUrl = "/assets/categories/cupcake.jpg", SortOrder = 3 }
            );

    }
}
