using backend.Infrastructure;
using backend.Models;
using Microsoft.EntityFrameworkCore;

namespace backend.Repositories;

public interface IUserRepository
{
    Task<User?> Get(int id, bool tracking = true);
    Task<User?> Get(string username, bool tracking = true);
    Task Add(User user);
    Task Update(User user);
}

public class UserRepository(TableContext tableContext) : IUserRepository

{
    public Task<User?> Get(int id, bool tracking = true)
    {
        var query = tableContext.Users.AsQueryable();

        if (!tracking)
            query = query.AsNoTracking();

        return query.FirstOrDefaultAsync(u => u.Id == id);

    }

    public Task<User?> Get(string username, bool tracking = true)
    {
        var query = tableContext.Users.AsQueryable();
        
        if (!tracking)
            query = query.AsNoTracking();
        
        return query.FirstOrDefaultAsync(u => u.Username == username);
    }

    public async Task Add(User user)
    {
        ArgumentNullException.ThrowIfNull(user);

        await tableContext.Users.AddAsync(user);
        await tableContext.SaveChangesAsync();
    }
    
    public async Task Update(User user)
    {
        ArgumentNullException.ThrowIfNull(user);
        
        if (tableContext.Entry(user).State == EntityState.Detached)
            tableContext.Users.Update(user);
        
        await tableContext.SaveChangesAsync();
    }
}