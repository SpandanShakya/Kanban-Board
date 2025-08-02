using System.ComponentModel.DataAnnotations;

namespace KanbanBoardApi
{
    public class ProjectTask
    {
        [Key]
        public int TaskId { get; set; }
        [Required]
        public string Name { get; set; } = null!;

        [Required]
        public string Description { get; set; } = null!;

        [Required]
        [Range(1, 21, ErrorMessage = "Duration Needs to be between 1 and 21 Days")]
        public int Duration { get; set; }

        [Required]
        public string Status { get; set; } = null!;

        public DateTime DateAssigned { get; set; } = DateTime.Now;
    }
}

