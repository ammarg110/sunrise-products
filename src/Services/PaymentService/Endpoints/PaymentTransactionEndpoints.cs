using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using PaymentService.Data;
using PaymentService.Models;
using Sunrise.BuildingBlocks.Eventing;

namespace PaymentService.Endpoints;


public sealed record CreateRequest(Guid OrderId, string Provider, string PaymentReference, decimal Amount, string Currency, string PaymentStatus);
public sealed record UpdateRequest(string Provider, string PaymentReference, decimal Amount, string Currency, string PaymentStatus);


public static class PaymentTransactionEndpoints
{
    public static IEndpointRouteBuilder MapPaymentTransactionEndpoints(this IEndpointRouteBuilder app)
    {
        var group = app.MapGroup("/api/payment").WithTags("PaymentService").RequireAuthorization();

        group.MapGet("/", async ([FromServices] AppDbContext db, CancellationToken ct) =>
        {
            var items = await db.PaymentTransactions.OrderByDescending(x => x.CreatedOnUtc).ToListAsync(ct);
            return Results.Ok(items);
        })
        .WithName("GetPayments");

        group.MapGet("/{id:guid}", async (Guid id, [FromServices] AppDbContext db, CancellationToken ct) =>
        {
            var item = await db.PaymentTransactions.FirstOrDefaultAsync(x => x.Id == id, ct);
            return item is null ? Results.NotFound() : Results.Ok(item);
        });

        group.MapPost("/", async ([FromBody] CreateRequest request, [FromServices] AppDbContext db, [FromServices] IEventPublisher publisher, CancellationToken ct) =>
        {

            var item = new PaymentTransaction
            {
                OrderId = request.OrderId,
                Provider = request.Provider,
                PaymentReference = request.PaymentReference,
                Amount = request.Amount,
                Currency = request.Currency,
                PaymentStatus = request.PaymentStatus
            };

            db.PaymentTransactions.Add(item);
            await db.SaveChangesAsync(ct);
            await publisher.PublishAsync("payment.created", new { item.Id, item.OrderId, item.Provider, item.PaymentReference, item.Amount }, ct);
            return Results.Created($"/api/payment/{item.Id}", item);
        });

        group.MapPut("/{id:guid}", async (Guid id, [FromBody] UpdateRequest request, [FromServices] AppDbContext db, CancellationToken ct) =>
        {
            var entity = await db.PaymentTransactions.FirstOrDefaultAsync(x => x.Id == id, ct);
            if (entity is null) return Results.NotFound();


            entity.Provider = request.Provider;
            entity.PaymentReference = request.PaymentReference;
            entity.Amount = request.Amount;
            entity.Currency = request.Currency;
            entity.PaymentStatus = request.PaymentStatus;

            entity.ModifiedOnUtc = DateTimeOffset.UtcNow;
            await db.SaveChangesAsync(ct);
            return Results.Ok(entity);
        });

        group.MapDelete("/{id:guid}", async (Guid id, [FromServices] AppDbContext db, CancellationToken ct) =>
        {
            var entity = await db.PaymentTransactions.FirstOrDefaultAsync(x => x.Id == id, ct);
            if (entity is null) return Results.NotFound();
            db.Remove(entity);
            await db.SaveChangesAsync(ct);
            return Results.NoContent();
        });

        return app;
    }
}
