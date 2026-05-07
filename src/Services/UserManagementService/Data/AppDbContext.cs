using Microsoft.EntityFrameworkCore;
using UserManagementService.Models;

namespace UserManagementService.Data;

public sealed class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

    public DbSet<UserProfile> UserProfiles => Set<UserProfile>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

            modelBuilder.Entity<UserProfile>().HasData(
                new UserProfile { Id = Guid.Parse("10000000-0000-0000-0000-000000000001"), ExternalIdentityId = "entra-user-1", Email = "customer1@sunriseproducts.com", DisplayName = "Neha Baker", Role = "Customer", IsPartnerUser = false },
                new UserProfile { Id = Guid.Parse("10000000-0000-0000-0000-000000000002"), ExternalIdentityId = "entra-admin-1", Email = "admin@sunriseproducts.com", DisplayName = "Sunrise Admin", Role = "Admin", IsPartnerUser = false }
            );

    }
}
