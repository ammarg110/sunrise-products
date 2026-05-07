using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using OrderService.Data;
using OrderService.Models;
using Sunrise.BuildingBlocks.Eventing;

namespace OrderService.Endpoints;


public sealed record CreateRequest(string OrderNumber, string CustomerId, decimal OrderTotal, string Currency, string Status);
public sealed record UpdateRequest(decimal OrderTotal, string Currency, string Status);


public static class OrderEndpoints
{
    public static IEndpointRouteBuilder MapOrderEndpoints(this IEndpointRouteBuilder app)
    {
        var group = app.MapGroup("/api/order").WithTags("OrderService").RequireAuthorization();

        group.MapGet("/", async ([FromServices] AppDbContext db, CancellationToken ct) =>
        {
            var items = await db.Orders.OrderByDescending(x => x.CreatedOnUtc).ToListAsync(ct);
            return Results.Ok(items);
        })
        .WithName("GetOrders");

        group.MapGet("/{id:guid}", async (Guid id, [FromServices] AppDbContext db, CancellationToken ct) =>
        {
            var item = await db.Orders.FirstOrDefaultAsync(x => x.Id == id, ct);
            return item is null ? Results.NotFound() : Results.Ok(item);
        });

        group.MapPost("/", async ([FromBody] CreateRequest request, [FromServices] AppDbContext db, [FromServices] IEventPublisher publisher, CancellationToken ct) =>
        {

            var item = new Order
            {
                OrderNumber = request.OrderNumber,
                CustomerId = request.CustomerId,
                OrderTotal = request.OrderTotal,
                Currency = request.Currency,
                Status = request.Status
            };

            db.Orders.Add(item);
            await db.SaveChangesAsync(ct);
            await publisher.PublishAsync("order.created", new { item.Id, item.OrderNumber, item.CustomerId, item.OrderTotal }, ct);
            return Results.Created($"/api/order/{item.Id}", item);
        });

        group.MapPut("/{id:guid}", async (Guid id, [FromBody] UpdateRequest request, [FromServices] AppDbContext db, CancellationToken ct) =>
        {
            var entity = await db.Orders.FirstOrDefaultAsync(x => x.Id == id, ct);
            if (entity is null) return Results.NotFound();


            entity.OrderTotal = request.OrderTotal;
            entity.Currency = request.Currency;
            entity.Status = request.Status;

            entity.ModifiedOnUtc = DateTimeOffset.UtcNow;
            await db.SaveChangesAsync(ct);
            return Results.Ok(entity);
        });

        group.MapDelete("/{id:guid}", async (Guid id, [FromServices] AppDbContext db, CancellationToken ct) =>
        {
            var entity = await db.Orders.FirstOrDefaultAsync(x => x.Id == id, ct);
            if (entity is null) return Results.NotFound();
            db.Remove(entity);
            await db.SaveChangesAsync(ct);
            return Results.NoContent();
        });

        return app;
    }
}
