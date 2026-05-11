namespace DoNext.DTOs.ToDoTasks
{
    public class ToDoTaskQuery
    {
        public string? Search { get; set; }

        public bool? Completed  { get; set; }

        public DateTime? AvailableAfter { get; set; }

        public DateTime? DueBefore { get; set; }

        public bool OverDue { get; set; }

        public int Page { get; set; } = 1;

        public int PageSize { get; set; } = 10;
    }
}
