using Example.InterviewQuestion001.Api.Dtos;
using Example.InterviewQuestion001.Api.Services;
using Microsoft.AspNetCore.Mvc;

namespace Example.InterviewQuestion001.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class PersonsController : ControllerBase
{
    private readonly IPersonService _personService;

    public PersonsController(IPersonService personService) => _personService = personService;

    [HttpGet]
    [ProducesResponseType(typeof(IReadOnlyList<PersonDto>), StatusCodes.Status200OK)]
    public async Task<ActionResult<IReadOnlyList<PersonDto>>> GetPersons(CancellationToken ct)
    {
        var persons = await _personService.GetPersonsAsync(ct);
        return Ok(persons);
    }

    [HttpGet("{id:int}")]
    [ProducesResponseType(typeof(PersonDto), StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<ActionResult<PersonDto>> GetPerson(int id, CancellationToken ct)
    {
        var person = await _personService.GetPersonAsync(id, ct);
        return person is null ? NotFound() : Ok(person);
    }

    [HttpPost]
    [ProducesResponseType(typeof(PersonDto), StatusCodes.Status201Created)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    public async Task<ActionResult<PersonDto>> CreatePerson(
        [FromBody] CreatePersonRequest request,
        CancellationToken ct)
    {
        var person = await _personService.CreatePersonAsync(request, ct);
        return CreatedAtAction(nameof(GetPerson), new { id = person.Id }, person);
    }
}
