using DoNext.Common.Exceptions;
using DoNext.Data;
using DoNext.DTOs;
using DoNext.DTOs.ToDoTasks;
using DoNext.Models;
using Microsoft.EntityFrameworkCore;

namespace DoNext.Repositories.ToDoTasks
{
    public class ToDoTaskRepository : IToDoTaskRepository
    {
        private readonly AppDbContext _context;

        public ToDoTaskRepository(AppDbContext context)
        {
            _context = context;
        }

        public async Task<ToDoTask> CreateAsync(ToDoTask task)
        {
            _context.ToDoTasks.Add(task);
            return task;
        }

        public async Task<ToDoTask?> GetByIdAsync(Guid id, Guid ownerId)
        {
            return await _context.ToDoTasks
                .Include(t => t.CreatedBy)
                .Include(t => t.ModifiedBy)
                .Include(t => t.Owner)
                .FirstOrDefaultAsync(x => x.Id == id && x.OwnerId == ownerId);
        }

        public async Task<ToDoTask> UpdateAsync(ToDoTask task)
        {
            _context.ToDoTasks.Update(task);

            return task;
        }

        public async Task DeleteAsync(ToDoTask task)
        {
            _context.ToDoTasks.Remove(task);
        }

        public async Task<PagedResult<ToDoTask>> GetListAsync(ToDoTaskQuery query, Guid ownerId)
        {
            var tasksQuery = _context.ToDoTasks
                .Include(t => t.CreatedBy)
                .Include(t => t.ModifiedBy)
                .Include(t => t.Owner)
                .Where(t => t.OwnerId == ownerId);

            if (!string.IsNullOrWhiteSpace(query.Search))
            {
                tasksQuery = tasksQuery.Where(t =>
                    t.Name.Contains(query.Search) ||
                    t.Description.Contains(query.Search));
            }

            if (query.Completed == true)
            {
                tasksQuery = tasksQuery.Where(t => t.IsCompleted == query.Completed);
            }

            if (query.AvailableAfter.HasValue)
            {
                tasksQuery = tasksQuery.Where(t =>
                    t.AvailableFromUtc >= query.AvailableAfter);
            }

            if (query.DueBefore.HasValue)
            {
                tasksQuery = tasksQuery.Where(t =>
                    t.DeadlineUtc <= query.DueBefore);
            }

            if (query.OverDue == true)
            {
                tasksQuery = tasksQuery.Where(t =>
                    !t.IsCompleted &&
                    t.DeadlineUtc != null &&
                    t.DeadlineUtc < DateTime.UtcNow);
            }

            tasksQuery = query.SortBy switch
            {
                ToDoTaskSortBy.Name =>
                    query.SortDescending
                        ? tasksQuery.OrderByDescending(t => t.Name)
                        : tasksQuery.OrderBy(t => t.Name),

                ToDoTaskSortBy.Deadline =>
                    query.SortDescending
                        ? tasksQuery.OrderByDescending(t => t.DeadlineUtc)
                        : tasksQuery.OrderBy(t => t.DeadlineUtc),

                _ =>
                    query.SortDescending
                        ? tasksQuery.OrderByDescending(t => t.CreatedAtUtc)
                        : tasksQuery.OrderBy(t => t.CreatedAtUtc),
            };

            var totalCount = await tasksQuery.CountAsync();

            var items = await tasksQuery
                .Skip((query.Page - 1) * query.PageSize)
                .Take(query.PageSize)
                .ToListAsync();

            return new PagedResult<ToDoTask>
            {
                Items = items,
                TotalCount = totalCount,
                Page = query.Page,
                PageSize = query.PageSize
            };
        }
    }
}
