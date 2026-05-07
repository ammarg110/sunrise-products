using Microsoft.EntityFrameworkCore;
using PaymentService.Models;

namespace PaymentService.Data;

public sealed class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

    public DbSet<PaymentTransaction> PaymentTransactions => Set<PaymentTransaction>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

            modelBuilder.Entity<PaymentTransaction>().HasData(
                new PaymentTransaction { Id = Guid.Parse("80000000-0000-0000-0000-000000000001"), OrderId = Guid.Parse("60000000-0000-0000-0000-000000000001"), Provider = "Razorpay", PaymentReference = "rzp_test_123", Amount = 45.50m, Currency = "INR", PaymentStatus = "Authorized" }
            );

    }
}
