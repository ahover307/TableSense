using backend.Models;
using Microsoft.EntityFrameworkCore;

namespace backend.Infrastructure;

public class TableContext(IConfiguration configuration) : DbContext
{
    public DbSet<User> Users { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<User>().ToTable("Users");
    }
}