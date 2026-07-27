using Example.InterviewQuestion001.Api.Models;
using Microsoft.EntityFrameworkCore;

namespace Example.InterviewQuestion001.Api.Data;

public class PersonDbContext : DbContext
{
    public PersonDbContext(DbContextOptions<PersonDbContext> options) : base(options)
    {
    }

    public DbSet<Person> Persons => Set<Person>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Person>(entity =>
        {
            entity.HasKey(p => p.Id);
            entity.Property(p => p.FirstName).IsRequired().HasMaxLength(100);
            entity.Property(p => p.LastName).IsRequired().HasMaxLength(100);
            entity.Property(p => p.BirthDate).IsRequired();
            entity.Property(p => p.Address).IsRequired().HasMaxLength(500);
        });

        SeedMockData(modelBuilder);
    }

    private static void SeedMockData(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Person>().HasData(
            new Person
            {
                Id = 1,
                FirstName = "สมชาย",
                LastName = "ใจดี",
                BirthDate = new DateOnly(1985, 3, 12),
                Address = "12 ถนนสุขุมวิท แขวงคลองเตย เขตคลองเตย กรุงเทพฯ 10110",
            },
            new Person
            {
                Id = 2,
                FirstName = "สมหญิง",
                LastName = "รักเรียน",
                BirthDate = new DateOnly(1990, 7, 25),
                Address = "45/7 หมู่ 3 ตำบลบางพลี อำเภอบางพลี สมุทรปราการ 10540",
            },
            new Person
            {
                Id = 3,
                FirstName = "ประเสริฐ",
                LastName = "มั่นคง",
                BirthDate = new DateOnly(1978, 11, 2),
                Address = "88 ถนนนิมมานเหมินท์ ตำบลสุเทพ อำเภอเมือง เชียงใหม่ 50200",
            },
            new Person
            {
                Id = 4,
                FirstName = "วิภาดา",
                LastName = "แสงทอง",
                BirthDate = new DateOnly(1995, 1, 18),
                Address = "301 ถนนมิตรภาพ ตำบลในเมือง อำเภอเมือง ขอนแก่น 40000",
            },
            new Person
            {
                Id = 5,
                FirstName = "อนุชา",
                LastName = "พงษ์ไทย",
                BirthDate = new DateOnly(1982, 5, 30),
                Address = "17 ซอยรามคำแหง 24 แขวงหัวหมาก เขตบางกะปิ กรุงเทพฯ 10240",
            },
            new Person
            {
                Id = 6,
                FirstName = "กัญญา",
                LastName = "ศรีสุข",
                BirthDate = new DateOnly(1999, 9, 9),
                Address = "6/12 ถนนเพชรเกษม ตำบลหาดใหญ่ อำเภอหาดใหญ่ สงขลา 90110",
            },
            new Person
            {
                Id = 7,
                FirstName = "ธนากร",
                LastName = "วงศ์วิวัฒน์",
                BirthDate = new DateOnly(1988, 12, 5),
                Address = "220 ถนนสุรนารี ตำบลในเมือง อำเภอเมือง นครราชสีมา 30000",
            },
            new Person
            {
                Id = 8,
                FirstName = "ปิยะดา",
                LastName = "จันทร์เพ็ญ",
                BirthDate = new DateOnly(1993, 4, 21),
                Address = "99 หมู่ 5 ตำบลบ้านสวน อำเภอเมือง ชลบุรี 20000",
            },
            new Person
            {
                Id = 9,
                FirstName = "ณัฐพล",
                LastName = "ทองดี",
                BirthDate = new DateOnly(2000, 8, 14),
                Address = "58 ถนนพหลโยธิน แขวงจอมพล เขตจตุจักร กรุงเทพฯ 10900",
            }
        );
    }
}
