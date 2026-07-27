using Example.InterviewQuestion001.Api.Data;
using Example.InterviewQuestion001.Api.Dtos;
using Example.InterviewQuestion001.Api.Models;
using Microsoft.EntityFrameworkCore;

namespace Example.InterviewQuestion001.Api.Services;

public interface IPersonService
{
    Task<IReadOnlyList<PersonDto>> GetPersonsAsync(CancellationToken ct = default);
    Task<PersonDto?> GetPersonAsync(int id, CancellationToken ct = default);
    Task<PersonDto> CreatePersonAsync(CreatePersonRequest request, CancellationToken ct = default);
}

public class PersonService : IPersonService
{
    private readonly PersonDbContext _db;
    private readonly TimeProvider _timeProvider;

    public PersonService(PersonDbContext db, TimeProvider timeProvider)
    {
        _db = db;
        _timeProvider = timeProvider;
    }

    public async Task<IReadOnlyList<PersonDto>> GetPersonsAsync(CancellationToken ct = default)
    {
        var persons = await _db.Persons
            .AsNoTracking()
            .OrderBy(p => p.Id)
            .ToListAsync(ct);

        return persons.Select(ToDto).ToList();
    }

    public async Task<PersonDto?> GetPersonAsync(int id, CancellationToken ct = default)
    {
        var person = await _db.Persons
            .AsNoTracking()
            .FirstOrDefaultAsync(p => p.Id == id, ct);

        return person is null ? null : ToDto(person);
    }

    public async Task<PersonDto> CreatePersonAsync(CreatePersonRequest request, CancellationToken ct = default)
    {
        var person = new Person
        {
            FirstName = request.FirstName.Trim(),
            LastName = request.LastName.Trim(),
            BirthDate = request.BirthDate,
            Address = request.Address.Trim(),
        };

        _db.Persons.Add(person);
        await _db.SaveChangesAsync(ct);

        return ToDto(person);
    }

    private PersonDto ToDto(Person person) => new(
        person.Id,
        person.FirstName,
        person.LastName,
        $"{person.FirstName} {person.LastName}",
        person.BirthDate,
        CalculateAge(person.BirthDate),
        person.Address);

    private int CalculateAge(DateOnly birthDate)
    {
        var currentYear = DateOnly.FromDateTime(_timeProvider.GetLocalNow().DateTime).Year;
        return currentYear - birthDate.Year;
    }
}
