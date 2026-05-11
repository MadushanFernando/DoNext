using DoNext.Common.Exceptions;
using System.Net;

namespace DoNext.Common.Middleware
{
    public class ExceptionMiddleware
    {
        private readonly RequestDelegate _next;

        public ExceptionMiddleware(RequestDelegate next)
        {
            _next = next;
        }

        public async Task Invoke(HttpContext context)
        {
            try

            {
                await _next(context);
            }
            catch (ConflictException ex) 
            {
                await HandleException(context, ex, HttpStatusCode.Conflict, ex.Message);
            }
            catch (NotFoundException ex)
            {
                await HandleException(context, ex, HttpStatusCode.NotFound, ex.Message);
            }
            catch (UnauthorizedException ex)
            {
                await HandleException(context, ex, HttpStatusCode.Unauthorized, ex.Message);
            }
            catch (BadRequestException ex)
            {
                await HandleException(context, ex, HttpStatusCode.BadRequest, ex.Message);
            }
            catch (AppException ex)
            {
                await HandleException(context, ex, HttpStatusCode.BadRequest, ex.Message);
            }
            catch (Exception)
            {
                await HandleException(
                    context,
                    null,
                    HttpStatusCode.InternalServerError,
                    "Something went wrong"
                );
            }
        }

        private static async Task HandleException(
            HttpContext context,
            Exception? ex,
            HttpStatusCode statusCode,
            string message) 
        {
            context.Response.ContentType = "application/json";
            context.Response.StatusCode = (int)statusCode;

            await context.Response.WriteAsJsonAsync(
            new
            {
                success = false,
                error = message
            });
        }
    }

    

    
}
