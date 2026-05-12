using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace DoNext.Migrations
{
    /// <inheritdoc />
    public partial class FixUserRelation : Migration
    {
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_ToDoTasks_Users_UserId1",
                schema: "DoNext",
                table: "ToDoTasks");

            migrationBuilder.DropForeignKey(
                name: "FK_ToDoTasks_Users_UserId2",
                schema: "DoNext",
                table: "ToDoTasks");

            migrationBuilder.DropForeignKey(
                name: "FK_ToDoTasks_Users_UserId",
                schema: "DoNext",
                table: "ToDoTasks");

            migrationBuilder.DropIndex(
                name: "IX_ToDoTasks_UserId1",
                schema: "DoNext",
                table: "ToDoTasks");

            migrationBuilder.DropIndex(
                name: "IX_ToDoTasks_UserId2",
                schema: "DoNext",
                table: "ToDoTasks");

            migrationBuilder.DropIndex(
                name: "IX_ToDoTasks_UserId",
                schema: "DoNext",
                table: "ToDoTasks");

            migrationBuilder.DropColumn(
                name: "UserId1",
                schema: "DoNext",
                table: "ToDoTasks");

            migrationBuilder.DropColumn(
                name: "UserId2",
                schema: "DoNext",
                table: "ToDoTasks");

            migrationBuilder.DropColumn(
                name: "UserId",
                schema: "DoNext",
                table: "ToDoTasks");
        }

        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<Guid>(
                name: "UserId1",
                schema: "DoNext",
                table: "ToDoTasks",
                type: "uniqueidentifier",
                nullable: true);

            migrationBuilder.AddColumn<Guid>(
                name: "UserId2",
                schema: "DoNext",
                table: "ToDoTasks",
                type: "uniqueidentifier",
                nullable: true);

            migrationBuilder.AddColumn<Guid>(
                name: "UserId",
                schema: "DoNext",
                table: "ToDoTasks",
                type: "uniqueidentifier",
                nullable: true);

            migrationBuilder.CreateIndex(
                name: "IX_ToDoTasks_UserId1",
                schema: "DoNext",
                table: "ToDoTasks",
                column: "UserId1");

            migrationBuilder.CreateIndex(
                name: "IX_ToDoTasks_UserId2",
                schema: "DoNext",
                table: "ToDoTasks",
                column: "UserId2");

            migrationBuilder.CreateIndex(
                name: "IX_ToDoTasks_UserId",
                schema: "DoNext",
                table: "ToDoTasks",
                column: "UserId");

            migrationBuilder.AddForeignKey(
                name: "FK_ToDoTasks_Users_UserId1",
                schema: "DoNext",
                table: "ToDoTasks",
                column: "UserId1",
                principalTable: "Users",
                principalColumn: "Id");

            migrationBuilder.AddForeignKey(
                name: "FK_ToDoTasks_Users_UserId2",
                schema: "DoNext",
                table: "ToDoTasks",
                column: "UserId2",
                principalTable: "Users",
                principalColumn: "Id");

            migrationBuilder.AddForeignKey(
                name: "FK_ToDoTasks_Users_UserId",
                schema: "DoNext",
                table: "ToDoTasks",
                column: "UserId",
                principalTable: "Users",
                principalColumn: "Id");
        }
    }
}
