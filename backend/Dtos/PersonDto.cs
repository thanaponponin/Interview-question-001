namespace Example.InterviewQuestion001.Api.Dtos;

public record PersonDto(
    int Id,
    string FirstName,
    string LastName,
    string FullName,
    DateOnly BirthDate,
    int Age,
    string Address);
