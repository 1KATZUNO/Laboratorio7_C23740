using Inventario.MODEL;
using Microsoft.EntityFrameworkCore;

namespace Inventario.DA
{
    public class AppDbContext : DbContext
    {

       public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

  // Cada DbSet = una tabla
       public DbSet<Producto> Productos { get; set; }


        protected override void
          OnModelCreating(
            ModelBuilder modelBuilder)
        {
            // Seed inicial de productos. EF Core traduce HasData a INSERTs
            // dentro de la migración y los persiste físicamente en la tabla
            // Productos al ejecutar la migración o el script SQL.
            modelBuilder.Entity<Producto>().HasData(
                new Producto { Id = 1, Nombre = "Laptop Lenovo ThinkPad", Categoria = "Electrónica", Precio = 750000, Stock = 12 },
                new Producto { Id = 2, Nombre = "Monitor LG 27\"", Categoria = "Electrónica", Precio = 220000, Stock = 18 },
                new Producto { Id = 3, Nombre = "Teclado mecánico Logitech", Categoria = "Accesorios", Precio = 55000, Stock = 30 },
                new Producto { Id = 4, Nombre = "Mouse inalámbrico", Categoria = "Accesorios", Precio = 18000, Stock = 45 },
                new Producto { Id = 5, Nombre = "Silla ergonómica", Categoria = "Mobiliario", Precio = 185000, Stock = 8 },
                new Producto { Id = 6, Nombre = "Escritorio en L", Categoria = "Mobiliario", Precio = 240000, Stock = 5 },
                new Producto { Id = 7, Nombre = "Impresora Epson EcoTank", Categoria = "Oficina", Precio = 165000, Stock = 7 },
                new Producto { Id = 8, Nombre = "Resma papel carta", Categoria = "Oficina", Precio = 4500, Stock = 200 }
            );

            base.OnModelCreating(modelBuilder);
        }


    }
}
