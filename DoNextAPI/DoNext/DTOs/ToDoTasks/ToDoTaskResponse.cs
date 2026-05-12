namespace DoNext.DTOs.ToDoTasks
{
    public class ToDoTaskResponse
    {
        public Guid Id { get; set; }

        public string Name { get; set; } = string.Empty;

        public string Description { get; set; } = string.Empty;

        public DateTime? AvailableFromUtc { get; set; }

        public DateTime? DeadlineUtc { get; set; }

        public bool IsCompleted { get; set; }

        public DateTime? CompletedOn { get; set; }

        public DateTime CreatedAtUtc { get; set; }

        public DateTime? UpdatedAtUtc { get; set; }

        public Guid CreatedById { get; set; }

        public string CreatedByName { get; set; } = string.Empty;

        public Guid? ModifiedById { get; set; }

        public string ModifiedByName { get; set; } = string.Empty;

        public Guid OwnerId { get; set; }

        public string OwnerName { get; set; } = string.Empty;
    }
}
