using DoNext.DTOs.Users;
using DoNext.Models;

namespace DoNext.Services.Users
{
    public interface IUserService
    {
        Task<UserResponse> RegisterAsync(CreateUserRequest dto);

        Task<UserResponse> LoginAsync(LoginRequest dto);
    }
}
