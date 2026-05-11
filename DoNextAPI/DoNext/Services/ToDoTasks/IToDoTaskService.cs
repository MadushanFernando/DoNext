using DoNext.DTOs;
using DoNext.DTOs.ToDoTasks;
using DoNext.Models;

namespace DoNext.Services.ToDoTasks
{
    public interface IToDoTaskService
    {
        Task<Guid> CreateAsync(CreateToDoTaskRequest dto, Guid ownerId);

        Task<ToDoTaskResponse> GetByIdAsync(Guid id, Guid ownerId);

        Task<Guid> UpdateAsync(Guid id, UpdateToDoTaskRequest updatedTask, Guid ownerId, Guid modifiedById);

        Task<Guid> MarkAsCompletedAsync(Guid id, Guid ownerId, Guid modifiedById);

        Task DeleteAsync(Guid id, Guid ownerId);

        Task<PagedResult<ToDoTaskResponse>> GetListAsync(ToDoTaskQuery query, Guid ownerId);
    }
}
