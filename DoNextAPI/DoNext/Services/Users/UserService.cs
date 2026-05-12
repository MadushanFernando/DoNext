using DoNext.Common.Exceptions;
using DoNext.Data;
using DoNext.DTOs.Users;
using DoNext.Models;
using DoNext.Repositories.Users;
using System.ComponentModel.DataAnnotations;
using System.Net.Mail;
using System.Security.Cryptography;
using System.Text;

namespace DoNext.Services.Users
{
    public class UserService : IUserService
    {
        private readonly IUserRepository _userRepository;
        private readonly AppDbContext _context;

        public UserService(IUserRepository userRepository, AppDbContext context)
        {
            _userRepository = userRepository;
            _context = context;
        }

        private bool IsStrongPassword(string password)
        {
            if (string.IsNullOrWhiteSpace(password))
                return false;

            bool hasUpper = password.Any(char.IsUpper);
            bool hasLower = password.Any(char.IsLower);
            bool hasDigit = password.Any(char.IsDigit);
            bool hasSpecial = password.Any(ch => !char.IsLetterOrDigit(ch));

            return password.Length >= 8
                && password.Length <= 16
                && hasUpper
                && hasLower
                && hasDigit
                && hasSpecial;
        }

        public async Task<Guid> RegisterAsync(CreateUserRequest dto)
        {
            try
            {
                var mailAddress = new MailAddress(dto.Email);
            }
            catch
            {
                throw new BadRequestException("Email format is invalid");
            }

            if (dto.Username.Length < 5 || dto.Username.Length > 16)
                throw new BadRequestException("Username must be between 5 and 16 characters");

            if (dto.Password.Length < 8 || dto.Password.Length > 16)
                throw new BadRequestException("Password must be between 8 and 16 characters");

            if (!IsStrongPassword(dto.Password))
                throw new BadRequestException("Password is not strong enough");

            var existingUser = await _userRepository.GetByUsernameAsync(dto.Username);

            if (existingUser != null)
                throw new ConflictException("Username is already in use");

            existingUser = await _userRepository.GetByEmailAsync(dto.Email);

            if (existingUser != null)
                throw new ConflictException("Email is already in use");

            var user = new User
            {
                Id = Guid.NewGuid(),
                Username = dto.Username,
                Email = dto.Email,
                PasswordHash = HashPassword(dto.Password),
                CreatedAtUtc = DateTime.UtcNow
            };

            await _userRepository.CreateAsync(user);

            await _context.SaveChangesAsync();

            return user.Id;
        }

        public async Task<UserResponse> LoginAsync(LoginRequest dto)
        {
            var user = await _userRepository.GetByUsernameAsync(dto.Username);

            if (user == null)
                throw new UnauthorizedException("Invalid login details");

            var hashedInput = HashPassword(dto.Password);

            if (user.PasswordHash != hashedInput)
                throw new UnauthorizedException("Invalid login details");

            var userResponse = new UserResponse
            {
                Id = user.Id,
                Username = user.Username,
                Email = user.Email,
                CreatedAtUtc = user.CreatedAtUtc
            };

            return userResponse;
        }

        private string HashPassword(string password)
        {
            using var sha = SHA256.Create();
            var bytes = sha.ComputeHash(Encoding.UTF8.GetBytes(password));
            return Convert.ToBase64String(bytes);
        }
    }
}
