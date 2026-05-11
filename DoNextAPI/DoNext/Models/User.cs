namespace DoNext.Models
{
    public class User
    {
        public Guid Id { get; set; }

        public string Username { get; set; } = string.Empty;

        public string Email { get; set; } = string.Empty;

        public string PasswordHash { get; set; } = string.Empty;

        public DateTime CreatedAtUtc { get; set; }

        public DateTime? UpdatedAtUtc { get; set; }

        public ICollection<ToDoTask> CreatedTasks { get; set; } = new List<ToDoTask>();

        public ICollection<ToDoTask> ModifiedTasks { get; set; } = new List<ToDoTask>();

        public ICollection<ToDoTask> OwnedTasks { get; set; } = new List<ToDoTask>();
    }
}
