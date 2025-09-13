using Microsoft.EntityFrameworkCore;
using SupportTicketSystem.DAL.Interfaces;
using System.Linq.Expressions;
using SupportTicketSystem.DAL;

namespace SupportTicketSystem.DAL.Repositories
{
    public class GenericRepository<T>:IGenericRepositoy<T> where T : class
    {
        protected readonly SupportDbContext _context;
        protected readonly DbSet<T> _dbSet;

    
       
        public GenericRepository(SupportDbContext context,DbSet<T> dbSet)
        {
            _context = context;
            _dbSet = context.Set<T>();
        }
        public IQueryable<T> Query() => _dbSet.AsQueryable();
        public async Task<IEnumerable<T>> GetAllAsync()
        {
            return await _dbSet.ToListAsync();
        }
        public async Task<T?> GetByIdAsync(Guid id)
        {
            return await _dbSet.FindAsync(id);
        }

        public async Task<IEnumerable<T>> FindAsync(Expression<Func<T,bool>> predicate)
        {
            return await _dbSet.Where(predicate).ToListAsync();
        }
        public async Task AddAsync(T entity)
        {
            await _dbSet.AddAsync(entity);
        }
        public void Update(T entity)
        {
            _dbSet.Update(entity);
        }
        public void Remove(T entity)
        {
            _dbSet.Remove(entity);
        }
    }
}
