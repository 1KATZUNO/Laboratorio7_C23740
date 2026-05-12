using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace Inventario.DA.Migrations
{
    /// <inheritdoc />
    public partial class CreacionInicial : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "Productos",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    Nombre = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    Categoria = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    Precio = table.Column<double>(type: "float", nullable: false),
                    Stock = table.Column<int>(type: "int", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Productos", x => x.Id);
                });

            migrationBuilder.InsertData(
                table: "Productos",
                columns: new[] { "Id", "Categoria", "Nombre", "Precio", "Stock" },
                values: new object[,]
                {
                    { 1, "Electrónica", "Laptop Lenovo ThinkPad", 750000.0, 12 },
                    { 2, "Electrónica", "Monitor LG 27\"", 220000.0, 18 },
                    { 3, "Accesorios", "Teclado mecánico Logitech", 55000.0, 30 },
                    { 4, "Accesorios", "Mouse inalámbrico", 18000.0, 45 },
                    { 5, "Mobiliario", "Silla ergonómica", 185000.0, 8 },
                    { 6, "Mobiliario", "Escritorio en L", 240000.0, 5 },
                    { 7, "Oficina", "Impresora Epson EcoTank", 165000.0, 7 },
                    { 8, "Oficina", "Resma papel carta", 4500.0, 200 }
                });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "Productos");
        }
    }
}
