using DoNext.Models;
using Microsoft.EntityFrameworkCore;

namespace DoNext.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
        {

        }

        public DbSet<User> Users { get; set; }
        public DbSet<ToDoTask> ToDoTasks {  get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.HasDefaultSchema("DoNext");

            modelBuilder.Entity<ToDoTask>()
                .HasOne(t => t.CreatedBy)
                .WithMany(u => u.CreatedTasks)
                .HasForeignKey(t => t.CreatedById)
                .OnDelete(DeleteBehavior.Restrict);

            modelBuilder.Entity<ToDoTask>()
                .HasOne(t => t.ModifiedBy)
                .WithMany(u => u.ModifiedTasks)
                .HasForeignKey(t => t.ModifiedById)
                .OnDelete(DeleteBehavior.Restrict);

            modelBuilder.Entity<ToDoTask>()
                .HasOne(t => t.Owner)
                .WithMany(u => u.OwnedTasks)
                .HasForeignKey(t => t.OwnerId)
                .OnDelete(DeleteBehavior.Restrict);

            base.OnModelCreating(modelBuilder);
        }
    }
}
