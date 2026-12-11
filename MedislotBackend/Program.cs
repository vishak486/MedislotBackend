using Microsoft.EntityFrameworkCore;
using MedislotBackend.Data;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseNpgsql(
        builder.Configuration.GetConnectionString("DefaultConnection")
    )
);

// Add services to the container.

builder.Services.AddControllers();
// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddOpenApi();

var app = builder.Build();

if (app.Environment.IsDevelopment())
{
    app.MapGet("/db-check", async (AppDbContext db) =>
    {
        try
        {
            bool connected = await db.Database.CanConnectAsync();

            return connected
                ? Results.Ok("Successfully connected to Supabase PostgreSQL!")
                : Results.Problem("Could not connect to the database.");
        }
        catch (Exception ex)
        {
            return Results.Problem(ex.Message);
        }
    });
}

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.UseHttpsRedirection();

app.UseAuthorization();

app.MapControllers();

app.Run();
