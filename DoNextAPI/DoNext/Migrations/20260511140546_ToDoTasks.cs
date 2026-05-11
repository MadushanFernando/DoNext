using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace DoNext.Migrations
{
    /// <inheritdoc />
    public partial class ToDoTasks : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "ToDoTasks",
                schema: "DoNext",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    Name = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Description = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    AvailableFromUtc = table.Column<DateTime>(type: "datetime2", nullable: true),
                    DeadlineUtc = table.Column<DateTime>(type: "datetime2", nullable: true),
                    IsCompleted = table.Column<bool>(type: "bit", nullable: false),
                    CompletedOn = table.Column<DateTime>(type: "datetime2", nullable: false),
                    CreatedAtUtc = table.Column<DateTime>(type: "datetime2", nullable: false),
                    UpdatedAtUtc = table.Column<DateTime>(type: "datetime2", nullable: true),
                    CreatedById = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    ModifiedById = table.Column<Guid>(type: "uniqueidentifier", nullable: true),
                    OwnerId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    UserId = table.Column<Guid>(type: "uniqueidentifier", nullable: true),
                    UserId1 = table.Column<Guid>(type: "uniqueidentifier", nullable: true),
                    UserId2 = table.Column<Guid>(type: "uniqueidentifier", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_ToDoTasks", x => x.Id);
                    table.ForeignKey(
                        name: "FK_ToDoTasks_Users_CreatedById",
                        column: x => x.CreatedById,
                        principalSchema: "DoNext",
                        principalTable: "Users",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                    table.ForeignKey(
                        name: "FK_ToDoTasks_Users_ModifiedById",
                        column: x => x.ModifiedById,
                        principalSchema: "DoNext",
                        principalTable: "Users",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                    table.ForeignKey(
                        name: "FK_ToDoTasks_Users_OwnerId",
                        column: x => x.OwnerId,
                        principalSchema: "DoNext",
                        principalTable: "Users",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                    table.ForeignKey(
                        name: "FK_ToDoTasks_Users_UserId",
                        column: x => x.UserId,
                        principalSchema: "DoNext",
                        principalTable: "Users",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_ToDoTasks_Users_UserId1",
                        column: x => x.UserId1,
                        principalSchema: "DoNext",
                        principalTable: "Users",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_ToDoTasks_Users_UserId2",
                        column: x => x.UserId2,
                        principalSchema: "DoNext",
                        principalTable: "Users",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateIndex(
                name: "IX_ToDoTasks_CreatedById",
                schema: "DoNext",
                table: "ToDoTasks",
                column: "CreatedById");

            migrationBuilder.CreateIndex(
                name: "IX_ToDoTasks_ModifiedById",
                schema: "DoNext",
                table: "ToDoTasks",
                column: "ModifiedById");

            migrationBuilder.CreateIndex(
                name: "IX_ToDoTasks_OwnerId",
                schema: "DoNext",
                table: "ToDoTasks",
                column: "OwnerId");

            migrationBuilder.CreateIndex(
                name: "IX_ToDoTasks_UserId",
                schema: "DoNext",
                table: "ToDoTasks",
                column: "UserId");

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
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "ToDoTasks",
                schema: "DoNext");
        }
    }
}
