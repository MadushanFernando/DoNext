using DoNext.DTOs;
using DoNext.DTOs.ToDoTasks;
using DoNext.Models;

namespace DoNext.Repositories.ToDoTasks
{
    public interface IToDoTaskRepository
    {
        Task<ToDoTask> CreateAsync(ToDoTask task);

        Task<ToDoTask?> GetByIdAsync(Guid id, Guid ownerId);

        Task<ToDoTask> UpdateAsync(ToDoTask updatedTask);

        Task DeleteAsync(ToDoTask task);

        Task<PagedResult<ToDoTask>> GetListAsync(ToDoTaskQuery query, Guid ownerId);
    }
}
