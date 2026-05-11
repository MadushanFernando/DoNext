using DoNext.Models;

namespace DoNext.Repositories.Users
{
    public interface IUserRepository
    {
        Task<User?> GetByUsernameAsync(string username);

        Task<User?> GetByEmailAsync(string email);

        Task<User> CreateAsync(User user);
    }
}
