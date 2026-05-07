using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using CatalogService.Data;
using CatalogService.Models;
using Sunrise.BuildingBlocks.Eventing;

namespace CatalogService.Endpoints;


public sealed record CreateRequest(string Code, string DisplayName, string Description, string HeroImageUrl, int SortOrder);
public sealed record UpdateRequest(string DisplayName, string Description, string HeroImageUrl, int SortOrder);


public static class CatalogCategoryEndpoints
{
    public static IEndpointRouteBuilder MapCatalogCategoryEndpoints(this IEndpointRouteBuilder app)
    {
        var group = app.MapGroup("/api/catalog").WithTags("CatalogService").RequireAuthorization();

        group.MapGet("/", async ([FromServices] AppDbContext db, CancellationToken ct) =>
        {
            var items = await db.CatalogCategories.OrderByDescending(x => x.CreatedOnUtc).ToListAsync(ct);
            return Results.Ok(items);
        })
        .WithName("GetCatalog");

        group.MapGet("/{id:guid}", async (Guid id, [FromServices] AppDbContext db, CancellationToken ct) =>
        {
            var item = await db.CatalogCategories.FirstOrDefaultAsync(x => x.Id == id, ct);
            return item is null ? Results.NotFound() : Results.Ok(item);
        });

        group.MapPost("/", async ([FromBody] CreateRequest request, [FromServices] AppDbContext db, [FromServices] IEventPublisher publisher, CancellationToken ct) =>
        {

            var item = new CatalogCategory
            {
                Code = request.Code,
                DisplayName = request.DisplayName,
                Description = request.Description,
                HeroImageUrl = request.HeroImageUrl,
                SortOrder = request.SortOrder
            };

            db.CatalogCategories.Add(item);
            await db.SaveChangesAsync(ct);
            await publisher.PublishAsync("catalog.category.created", new { item.Id, item.Code, item.DisplayName }, ct);
            return Results.Created($"/api/catalog/{item.Id}", item);
        });

        group.MapPut("/{id:guid}", async (Guid id, [FromBody] UpdateRequest request, [FromServices] AppDbContext db, CancellationToken ct) =>
        {
            var entity = await db.CatalogCategories.FirstOrDefaultAsync(x => x.Id == id, ct);
            if (entity is null) return Results.NotFound();


            entity.DisplayName = request.DisplayName;
            entity.Description = request.Description;
            entity.HeroImageUrl = request.HeroImageUrl;
            entity.SortOrder = request.SortOrder;

            entity.ModifiedOnUtc = DateTimeOffset.UtcNow;
            await db.SaveChangesAsync(ct);
            return Results.Ok(entity);
        });

        group.MapDelete("/{id:guid}", async (Guid id, [FromServices] AppDbContext db, CancellationToken ct) =>
        {
            var entity = await db.CatalogCategories.FirstOrDefaultAsync(x => x.Id == id, ct);
            if (entity is null) return Results.NotFound();
            db.Remove(entity);
            await db.SaveChangesAsync(ct);
            return Results.NoContent();
        });

        return app;
    }
}
