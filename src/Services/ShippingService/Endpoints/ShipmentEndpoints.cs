using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ShippingService.Data;
using ShippingService.Models;
using Sunrise.BuildingBlocks.Eventing;

namespace ShippingService.Endpoints;


public sealed record CreateRequest(Guid OrderId, string Carrier, string TrackingNumber, string ShippingStatus, string DeliveryAddress);
public sealed record UpdateRequest(string Carrier, string TrackingNumber, string ShippingStatus, string DeliveryAddress);


public static class ShipmentEndpoints
{
    public static IEndpointRouteBuilder MapShipmentEndpoints(this IEndpointRouteBuilder app)
    {
        var group = app.MapGroup("/api/shipping").WithTags("ShippingService").RequireAuthorization();

        group.MapGet("/", async ([FromServices] AppDbContext db, CancellationToken ct) =>
        {
            var items = await db.Shipments.OrderByDescending(x => x.CreatedOnUtc).ToListAsync(ct);
            return Results.Ok(items);
        })
        .WithName("GetShipments");

        group.MapGet("/{id:guid}", async (Guid id, [FromServices] AppDbContext db, CancellationToken ct) =>
        {
            var item = await db.Shipments.FirstOrDefaultAsync(x => x.Id == id, ct);
            return item is null ? Results.NotFound() : Results.Ok(item);
        });

        group.MapPost("/", async ([FromBody] CreateRequest request, [FromServices] AppDbContext db, [FromServices] IEventPublisher publisher, CancellationToken ct) =>
        {

            var item = new Shipment
            {
                OrderId = request.OrderId,
                Carrier = request.Carrier,
                TrackingNumber = request.TrackingNumber,
                ShippingStatus = request.ShippingStatus,
                DeliveryAddress = request.DeliveryAddress
            };

            db.Shipments.Add(item);
            await db.SaveChangesAsync(ct);
            await publisher.PublishAsync("shipping.created", new { item.Id, item.OrderId, item.Carrier, item.TrackingNumber }, ct);
            return Results.Created($"/api/shipping/{item.Id}", item);
        });

        group.MapPut("/{id:guid}", async (Guid id, [FromBody] UpdateRequest request, [FromServices] AppDbContext db, CancellationToken ct) =>
        {
            var entity = await db.Shipments.FirstOrDefaultAsync(x => x.Id == id, ct);
            if (entity is null) return Results.NotFound();


            entity.Carrier = request.Carrier;
            entity.TrackingNumber = request.TrackingNumber;
            entity.ShippingStatus = request.ShippingStatus;
            entity.DeliveryAddress = request.DeliveryAddress;

            entity.ModifiedOnUtc = DateTimeOffset.UtcNow;
            await db.SaveChangesAsync(ct);
            return Results.Ok(entity);
        });

        group.MapDelete("/{id:guid}", async (Guid id, [FromServices] AppDbContext db, CancellationToken ct) =>
        {
            var entity = await db.Shipments.FirstOrDefaultAsync(x => x.Id == id, ct);
            if (entity is null) return Results.NotFound();
            db.Remove(entity);
            await db.SaveChangesAsync(ct);
            return Results.NoContent();
        });

        return app;
    }
}
