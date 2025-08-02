using KanbanBoardApi.Data;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace KanbanBoardApi.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class KanbanBoardController : ControllerBase
    {
        public readonly KanbanBoardContext _context;

        public KanbanBoardController(KanbanBoardContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<ActionResult<List<ProjectTask>>> GetTasks()
        {
            return Ok(await _context.Tasks.ToListAsync());
        }

        [HttpGet("{TaskId}")]
        public async Task<ActionResult<ProjectTask>> GetTaskById(int TaskId)
        {
            var task = await _context.Tasks.FindAsync(TaskId);

            if (task is null)
                return NotFound();

            return Ok(task);
        }

        [HttpPost]
        public async Task<ActionResult<ProjectTask>> AddTask(ProjectTask newTask)
        {
            if (newTask is null)
                return BadRequest();

            _context.Tasks.Add(newTask);
            await _context.SaveChangesAsync();

            return RedirectToAction("GetTasks", "KanbanBoard");
        }

        [HttpPut("{TaskId}")]
        public async Task<IActionResult> UpdateTask(int TaskId, ProjectTask updatedTask)
        {
            var task = await _context.Tasks.FindAsync(TaskId);

            if (task is null)
                return NotFound();

            task.Name = updatedTask.Name;
            task.Description = updatedTask.Description;
            task.Duration = updatedTask.Duration;
            task.Status = updatedTask.Status;

            await _context.SaveChangesAsync();

            return NoContent();
        }

        [HttpDelete("{TaskId}")]
        public async Task<IActionResult> DeleteTask(int TaskId)
        {
            var task = await _context.Tasks.FindAsync(TaskId);

            if (task is null)
                return NotFound();

            _context.Tasks.Remove(task);
            await _context.SaveChangesAsync();

            return NoContent();
        }
    }
}
