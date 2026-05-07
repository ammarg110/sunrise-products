using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using UserManagementService.Data;
using UserManagementService.Models;
using Sunrise.BuildingBlocks.Eventing;

namespace UserManagementService.Endpoints;


public sealed record CreateRequest(string ExternalIdentityId, string Email, string DisplayName, string Role, bool IsPartnerUser);
public sealed record UpdateRequest(string Email, string DisplayName, string Role, bool IsPartnerUser);


public static class UserProfileEndpoints
{
    public static IEndpointRouteBuilder MapUserProfileEndpoints(this IEndpointRouteBuilder app)
    {
        var group = app.MapGroup("/api/user-management").WithTags("UserManagementService").RequireAuthorization();

        group.MapGet("/", async ([FromServices] AppDbContext db, CancellationToken ct) =>
        {
            var items = await db.UserProfiles.OrderByDescending(x => x.CreatedOnUtc).ToListAsync(ct);
            return Results.Ok(items);
        })
        .WithName("GetUsers");

        group.MapGet("/{id:guid}", async (Guid id, [FromServices] AppDbContext db, CancellationToken ct) =>
        {
            var item = await db.UserProfiles.FirstOrDefaultAsync(x => x.Id == id, ct);
            return item is null ? Results.NotFound() : Results.Ok(item);
        });

        group.MapPost("/", async ([FromBody] CreateRequest request, [FromServices] AppDbContext db, [FromServices] IEventPublisher publisher, CancellationToken ct) =>
        {

            var item = new UserProfile
            {
                ExternalIdentityId = request.ExternalIdentityId,
                Email = request.Email,
                DisplayName = request.DisplayName,
                Role = request.Role,
                IsPartnerUser = request.IsPartnerUser
            };

            db.UserProfiles.Add(item);
            await db.SaveChangesAsync(ct);
            await publisher.PublishAsync("user.profile.created", new { item.Id, item.Email, item.DisplayName }, ct);
            return Results.Created($"/api/user-management/{item.Id}", item);
        });

        group.MapPut("/{id:guid}", async (Guid id, [FromBody] UpdateRequest request, [FromServices] AppDbContext db, CancellationToken ct) =>
        {
            var entity = await db.UserProfiles.FirstOrDefaultAsync(x => x.Id == id, ct);
            if (entity is null) return Results.NotFound();


            entity.Email = request.Email;
            entity.DisplayName = request.DisplayName;
            entity.Role = request.Role;
            entity.IsPartnerUser = request.IsPartnerUser;

            entity.ModifiedOnUtc = DateTimeOffset.UtcNow;
            await db.SaveChangesAsync(ct);
            return Results.Ok(entity);
        });

        group.MapDelete("/{id:guid}", async (Guid id, [FromServices] AppDbContext db, CancellationToken ct) =>
        {
            var entity = await db.UserProfiles.FirstOrDefaultAsync(x => x.Id == id, ct);
            if (entity is null) return Results.NotFound();
            db.Remove(entity);
            await db.SaveChangesAsync(ct);
            return Results.NoContent();
        });

        return app;
    }
}
