using Microsoft.EntityFrameworkCore;

namespace KanbanBoardApi.Data
{
    public class KanbanBoardContext:DbContext
    {
        public KanbanBoardContext(DbContextOptions<KanbanBoardContext> options) : base(options) { }

        public DbSet<ProjectTask> Tasks { get; set; }
    }
}
