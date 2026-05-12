namespace DoNext.Models
{
    public class ToDoTask
    {
        public Guid Id { get; set; }

        public string Name { get; set; } = string.Empty;

        public string Description { get; set; } = string.Empty;

        public DateTime? AvailableFromUtc { get; set; }

        public DateTime? DeadlineUtc { get; set; }

        public bool IsCompleted { get; set; }

        public DateTime? CompletedOn {  get; set; }

        public DateTime CreatedAtUtc { get; set; }

        public DateTime? UpdatedAtUtc { get; set; }

        public Guid CreatedById { get; set; }

        public Guid? ModifiedById { get; set; }

        public Guid OwnerId { get; set; }

        public User CreatedBy { get; set; } = null!;

        public User? ModifiedBy { get; set; }

        public User Owner { get; set; } = null!;

    }
}
