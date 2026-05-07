using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ProductService.Data;
using ProductService.Models;
using Sunrise.BuildingBlocks.Eventing;

namespace ProductService.Endpoints;


public sealed record CreateRequest(string Sku, string Name, string CategoryCode, decimal Price, string Currency, string ImageUrl, bool IsFeatured, bool IsActive, string Description);
public sealed record UpdateRequest(string Name, string CategoryCode, decimal Price, string Currency, string ImageUrl, bool IsFeatured, bool IsActive, string Description);


public static class ProductEndpoints
{
    public static IEndpointRouteBuilder MapProductEndpoints(this IEndpointRouteBuilder app)
    {
        var group = app.MapGroup("/api/product").WithTags("ProductService").RequireAuthorization();

        group.MapGet("/", async ([FromServices] AppDbContext db, CancellationToken ct) =>
        {
            var items = await db.Products.OrderByDescending(x => x.CreatedOnUtc).ToListAsync(ct);
            return Results.Ok(items);
        })
        .WithName("GetProducts");

        group.MapGet("/{id:guid}", async (Guid id, [FromServices] AppDbContext db, CancellationToken ct) =>
        {
            var item = await db.Products.FirstOrDefaultAsync(x => x.Id == id, ct);
            return item is null ? Results.NotFound() : Results.Ok(item);
        });

        group.MapPost("/", async ([FromBody] CreateRequest request, [FromServices] AppDbContext db, [FromServices] IEventPublisher publisher, CancellationToken ct) =>
        {

            var item = new Product
            {
                Sku = request.Sku,
                Name = request.Name,
                CategoryCode = request.CategoryCode,
                Price = request.Price,
                Currency = request.Currency,
                ImageUrl = request.ImageUrl,
                IsFeatured = request.IsFeatured,
                IsActive = request.IsActive,
                Description = request.Description
            };

            db.Products.Add(item);
            await db.SaveChangesAsync(ct);
            await publisher.PublishAsync("product.created", new { item.Id, item.Sku, item.Name, item.Price }, ct);
            return Results.Created($"/api/product/{item.Id}", item);
        });

        group.MapPut("/{id:guid}", async (Guid id, [FromBody] UpdateRequest request, [FromServices] AppDbContext db, CancellationToken ct) =>
        {
            var entity = await db.Products.FirstOrDefaultAsync(x => x.Id == id, ct);
            if (entity is null) return Results.NotFound();


            entity.Name = request.Name;
            entity.CategoryCode = request.CategoryCode;
            entity.Price = request.Price;
            entity.Currency = request.Currency;
            entity.ImageUrl = request.ImageUrl;
            entity.IsFeatured = request.IsFeatured;
            entity.IsActive = request.IsActive;
            entity.Description = request.Description;

            entity.ModifiedOnUtc = DateTimeOffset.UtcNow;
            await db.SaveChangesAsync(ct);
            return Results.Ok(entity);
        });

        group.MapDelete("/{id:guid}", async (Guid id, [FromServices] AppDbContext db, CancellationToken ct) =>
        {
            var entity = await db.Products.FirstOrDefaultAsync(x => x.Id == id, ct);
            if (entity is null) return Results.NotFound();
            db.Remove(entity);
            await db.SaveChangesAsync(ct);
            return Results.NoContent();
        });

        return app;
    }
}
