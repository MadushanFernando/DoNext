using DoNext.Common.Exceptions;
using DoNext.Data;
using DoNext.DTOs;
using DoNext.DTOs.ToDoTasks;
using DoNext.Models;
using DoNext.Repositories.ToDoTasks;
using Microsoft.EntityFrameworkCore;

namespace DoNext.Services.ToDoTasks
{
    public class ToDoTaskService : IToDoTaskService
    {
        private readonly IToDoTaskRepository _toDoTaskRepository;
        private readonly AppDbContext _context;

        public ToDoTaskService(IToDoTaskRepository repository, AppDbContext context)
        {
            _toDoTaskRepository = repository;
            _context = context;
        }

        public async Task<Guid> CreateAsync(CreateToDoTaskRequest dto, Guid ownerId)
        {
            if (dto.AvailableFromUtc.HasValue && dto.DeadlineUtc.HasValue &&
                dto.AvailableFromUtc > dto.DeadlineUtc)
            {
                throw new BadRequestException("Available From must be earlier than Deadline.");
            }

            if (dto.DeadlineUtc.HasValue && dto.DeadlineUtc < DateTime.UtcNow)
            {
                throw new BadRequestException("Deadline must be in the future.");
            }

            var task = new ToDoTask
            {
                Id = Guid.NewGuid(),
                Name = dto.Name,
                Description = dto.Description,
                AvailableFromUtc = dto.AvailableFromUtc,
                DeadlineUtc = dto.DeadlineUtc,

                OwnerId = ownerId,
                CreatedById = ownerId,
                CreatedAtUtc = DateTime.UtcNow,

                IsCompleted = false
            };

            var result = await _toDoTaskRepository.CreateAsync(task);
            await _context.SaveChangesAsync();

            return result.Id;
        }

        public async Task<ToDoTaskResponse> GetByIdAsync(Guid id, Guid ownerId)
        {
            var task = await _toDoTaskRepository.GetByIdAsync(id, ownerId);

            if (task == null)
                throw new NotFoundException("Task not found");

            return new ToDoTaskResponse
            {
                Id = task.Id,
                Name = task.Name,
                Description = task.Description,
                AvailableFromUtc = task.AvailableFromUtc,
                DeadlineUtc = task.DeadlineUtc,
                IsCompleted = task.IsCompleted,
                CompletedOn = task.CompletedOn,
                CreatedAtUtc = task.CreatedAtUtc,
                UpdatedAtUtc = task.UpdatedAtUtc,

                CreatedById = task.CreatedById,
                CreatedByName = task.CreatedBy?.Username ?? string.Empty,

                ModifiedById = task.ModifiedById,
                ModifiedByName = task.ModifiedBy?.Username ?? string.Empty,

                OwnerId = task.OwnerId,
                OwnerName = task.Owner?.Username ?? string.Empty,
            };
        }

        public async Task<Guid> UpdateAsync(Guid id, UpdateToDoTaskRequest updatedTask, Guid ownerId, Guid modifiedById)
        {
            var task = await _toDoTaskRepository.GetByIdAsync(id, ownerId);

            if (task == null)
                throw new NotFoundException("Task not found");

            if (task.IsCompleted)
                throw new BadRequestException("Task is already completed");

            if (updatedTask.AvailableFromUtc.HasValue && updatedTask.DeadlineUtc.HasValue &&
                updatedTask.AvailableFromUtc > updatedTask.DeadlineUtc)
            {
                throw new BadRequestException("Available From must be earlier than Deadline.");
            }

            task.Name = updatedTask.Name;
            task.Description = updatedTask.Description;
            task.AvailableFromUtc = updatedTask.AvailableFromUtc;
            task.DeadlineUtc = updatedTask.DeadlineUtc;

            task.ModifiedById = modifiedById;
            task.UpdatedAtUtc = DateTime.UtcNow;

            await _toDoTaskRepository.UpdateAsync(task);
            await _context.SaveChangesAsync();

            return task.Id;
        }

        public async Task<Guid> MarkAsCompletedAsync(Guid id, Guid ownerId, Guid modifiedById)
        {
            var task = await _toDoTaskRepository.GetByIdAsync(id, ownerId);

            if (task == null)
                throw new NotFoundException("Task not found");

            if (task.IsCompleted)
                throw new BadRequestException("Task already completed");

            task.IsCompleted = true;
            task.CompletedOn = DateTime.UtcNow;
            task.ModifiedById = modifiedById;
            task.UpdatedAtUtc = DateTime.UtcNow;

            await _toDoTaskRepository.UpdateAsync(task);
            await _context.SaveChangesAsync();

            return task.Id;
        }

        public async Task DeleteAsync(Guid id, Guid ownerId)
        {
            var task = await _toDoTaskRepository.GetByIdAsync(id, ownerId);

            if (task == null)
                throw new NotFoundException("Task not found");

            await _toDoTaskRepository.DeleteAsync(task);
            await _context.SaveChangesAsync();
        }

        public async Task<PagedResult<ToDoTaskResponse>> GetListAsync(ToDoTaskQuery query, Guid ownerId)
        {
            var result = await _toDoTaskRepository.GetListAsync(query, ownerId);

            return new PagedResult<ToDoTaskResponse>
            {
                Items = result.Items.Select(t => new ToDoTaskResponse
                {
                    Id = t.Id,
                    Name = t.Name,
                    Description = t.Description,
                    AvailableFromUtc = t.AvailableFromUtc,
                    DeadlineUtc = t.DeadlineUtc,
                    IsCompleted = t.IsCompleted,
                    CompletedOn = t.CompletedOn,
                    CreatedAtUtc = t.CreatedAtUtc,
                    UpdatedAtUtc = t.UpdatedAtUtc,

                    CreatedById = t.CreatedById,
                    CreatedByName = t.CreatedBy?.Username ?? string.Empty,

                    ModifiedById = t.ModifiedById,
                    ModifiedByName = t.ModifiedBy?.Username ?? string.Empty,

                    OwnerId = t.OwnerId,
                    OwnerName = t.Owner.Username ?? string.Empty,
                }).ToList(),

                TotalCount = result.TotalCount,
                Page = result.Page,
                PageSize = result.PageSize
            };
        }
    }
}
