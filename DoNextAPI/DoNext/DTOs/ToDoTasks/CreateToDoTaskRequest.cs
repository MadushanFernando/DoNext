namespace DoNext.DTOs.ToDoTasks

{
    public class CreateToDoTaskRequest
    {

        public string Name { get; set; } = string.Empty;

        public string Description { get; set; } = string.Empty;

        public DateTime? AvailableFromUtc { get; set; }

        public DateTime? DeadlineUtc { get; set; }
    }
}
