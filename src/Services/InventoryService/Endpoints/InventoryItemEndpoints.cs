using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using InventoryService.Data;
using InventoryService.Models;
using Sunrise.BuildingBlocks.Eventing;

namespace InventoryService.Endpoints;


public sealed record CreateRequest(Guid ProductId, string Sku, int AvailableQuantity, int ReservedQuantity, int ReorderLevel);
public sealed record UpdateRequest(int AvailableQuantity, int ReservedQuantity, int ReorderLevel);


public static class InventoryItemEndpoints
{
    public static IEndpointRouteBuilder MapInventoryItemEndpoints(this IEndpointRouteBuilder app)
    {
        var group = app.MapGroup("/api/inventory").WithTags("InventoryService").RequireAuthorization();

        group.MapGet("/", async ([FromServices] AppDbContext db, CancellationToken ct) =>
        {
            var items = await db.InventoryItems.OrderByDescending(x => x.CreatedOnUtc).ToListAsync(ct);
            return Results.Ok(items);
        })
        .WithName("GetInventory");

        group.MapGet("/{id:guid}", async (Guid id, [FromServices] AppDbContext db, CancellationToken ct) =>
        {
            var item = await db.InventoryItems.FirstOrDefaultAsync(x => x.Id == id, ct);
            return item is null ? Results.NotFound() : Results.Ok(item);
        });

        group.MapPost("/", async ([FromBody] CreateRequest request, [FromServices] AppDbContext db, [FromServices] IEventPublisher publisher, CancellationToken ct) =>
        {

            var item = new InventoryItem
            {
                ProductId = request.ProductId,
                Sku = request.Sku,
                AvailableQuantity = request.AvailableQuantity,
                ReservedQuantity = request.ReservedQuantity,
                ReorderLevel = request.ReorderLevel
            };

            db.InventoryItems.Add(item);
            await db.SaveChangesAsync(ct);
            await publisher.PublishAsync("inventory.item.created", new { item.Id, item.ProductId, item.Sku, item.AvailableQuantity }, ct);
            return Results.Created($"/api/inventory/{item.Id}", item);
        });

        group.MapPut("/{id:guid}", async (Guid id, [FromBody] UpdateRequest request, [FromServices] AppDbContext db, CancellationToken ct) =>
        {
            var entity = await db.InventoryItems.FirstOrDefaultAsync(x => x.Id == id, ct);
            if (entity is null) return Results.NotFound();


            entity.AvailableQuantity = request.AvailableQuantity;
            entity.ReservedQuantity = request.ReservedQuantity;
            entity.ReorderLevel = request.ReorderLevel;

            entity.ModifiedOnUtc = DateTimeOffset.UtcNow;
            await db.SaveChangesAsync(ct);
            return Results.Ok(entity);
        });

        group.MapDelete("/{id:guid}", async (Guid id, [FromServices] AppDbContext db, CancellationToken ct) =>
        {
            var entity = await db.InventoryItems.FirstOrDefaultAsync(x => x.Id == id, ct);
            if (entity is null) return Results.NotFound();
            db.Remove(entity);
            await db.SaveChangesAsync(ct);
            return Results.NoContent();
        });

        return app;
    }
}
