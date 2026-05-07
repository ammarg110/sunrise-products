using Microsoft.EntityFrameworkCore;
using UserManagementService.Data;
using UserManagementService.Endpoints;
using Sunrise.BuildingBlocks.App;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddSunriseApiDefaults<AppDbContext>(builder.Configuration);
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection")));

var app = builder.Build();

app.UseSunriseApiDefaults();

using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();
    await db.Database.EnsureCreatedAsync();
}

app.MapUserProfileEndpoints();

app.Run();
