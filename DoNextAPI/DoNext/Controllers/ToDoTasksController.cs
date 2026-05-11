using DoNext.DTOs.ToDoTasks;
using DoNext.Models;
using DoNext.Services.ToDoTasks;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace DoNext.Controllers
{
    [Authorize]
    [Route("api/[controller]")]
    [ApiController]
    public class ToDoTasksController : ControllerBase
    {
        private readonly IToDoTaskService _service;

        public ToDoTasksController(IToDoTaskService service)
        {
            _service = service;
        }

        private Guid GetUserId()
        {
            return Guid.Parse(User.FindFirst("UserId")!.Value);
        }

        [HttpPost]
        public async Task<IActionResult> Create([FromBody] CreateToDoTaskRequest request)
        {
            var userId = GetUserId();

            var id = await _service.CreateAsync(request, userId);

            return CreatedAtAction(nameof(GetById), new { id }, id);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(Guid id)
        {
            var userId = GetUserId();

            var result = await _service.GetByIdAsync(id, userId);

            return Ok(result);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> Update(Guid id, [FromBody] UpdateToDoTaskRequest request)
        {
            var userId = GetUserId();

            var result = await _service.UpdateAsync(
                id,
                request,
                userId,
                userId
            );

            return Ok(result);
        }

        [HttpPatch("{id}/complete")]
        public async Task<IActionResult> MarkAsCompleted(Guid id)
        {
            var userId = GetUserId();

            var result = await _service.MarkAsCompletedAsync(
                id,
                userId,
                userId
            );

            return Ok(result);
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(Guid id)
        {
            var userId = GetUserId();

            await _service.DeleteAsync(id, userId);

            return NoContent();
        }

        [HttpGet]
        public async Task<IActionResult> GetList([FromQuery] ToDoTaskQuery query)
        {
            var userId = GetUserId();

            var result = await _service.GetListAsync(query, userId);

            return Ok(result);
        }
    }
}
