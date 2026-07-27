using System.ComponentModel.DataAnnotations;

namespace Example.InterviewQuestion001.Api.Dtos;

public class CreatePersonRequest
{
    [Required]
    [StringLength(100, MinimumLength = 1)]
    public string FirstName { get; set; } = string.Empty;

    [Required]
    [StringLength(100, MinimumLength = 1)]
    public string LastName { get; set; } = string.Empty;

    [Required]
    public DateOnly BirthDate { get; set; }

    [Required]
    [StringLength(500, MinimumLength = 1)]
    public string Address { get; set; } = string.Empty;
}
