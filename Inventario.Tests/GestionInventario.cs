using Inventario.BL;
using Inventario.DA;
using Microsoft.EntityFrameworkCore;

namespace Inventario.Tests
{
    public class GestionInventario
    {
        private static (GestorInventario gestor, AppDbContext db) CrearGestor()
        {
            var opciones = new DbContextOptionsBuilder<AppDbContext>()
                .UseInMemoryDatabase(databaseName: Guid.NewGuid().ToString())
                .Options;
            var db = new AppDbContext(opciones);
            db.Database.EnsureCreated();
            return (new GestorInventario(db), db);
        }

        [Fact]
        public void Se_Puede_Agregar_Un_Producto()
        {
            var (gestor, _) = CrearGestor();
            MODEL.Producto nuevoProducto = new MODEL.Producto { Nombre = "Tablet", Categoria = "Tecnología", Precio = 199.99, Stock = 30 };

            gestor.AgregarProducto(nuevoProducto);

            var productos = gestor.ObtenerProductos();
            Assert.Contains(productos, p => p.Nombre == "Tablet" && p.Categoria == "Tecnología");
        }

        [Fact]
        public void Se_Puede_Eliminar_Un_Producto()
        {
            var (gestor, _) = CrearGestor();
            // El seed ya carga 8 productos; tomamos uno cualquiera.
            var aEliminar = gestor.ObtenerProductos().First();

            gestor.EliminarProducto(aEliminar.Id);

            var productos = gestor.ObtenerProductos();
            Assert.DoesNotContain(productos, p => p.Id == aEliminar.Id);
        }

        [Fact]
        public void Se_Puede_Buscar_Producto_Por_Nombre()
        {
            var (gestor, _) = CrearGestor();
            string nombreProducto = "Laptop";

            MODEL.Producto nuevoProducto = new MODEL.Producto
            {
                Nombre = "Laptop Gamer",
                Categoria = "Tecnología",
                Precio = 199.99,
                Stock = 30
            };
            gestor.AgregarProducto(nuevoProducto);

            var productosEncontrados = gestor.BuscarProductosPorNombre(nombreProducto);

            Assert.NotEmpty(productosEncontrados);
            Assert.All(productosEncontrados, p =>
                Assert.True(p.Nombre.Contains(nombreProducto, StringComparison.OrdinalIgnoreCase)
                            || p.Categoria.Contains(nombreProducto, StringComparison.OrdinalIgnoreCase)));
        }

        [Fact]
        public void Se_Puede_Buscar_Producto_Por_Categoria()
        {
            var (gestor, _) = CrearGestor();
            string categoriaProducto = "Tecnología";

            MODEL.Producto nuevoProducto = new MODEL.Producto
            {
                Nombre = "Tablet",
                Categoria = "Tecnología",
                Precio = 199.99,
                Stock = 30
            };
            gestor.AgregarProducto(nuevoProducto);

            var productosPorCategoria = gestor.BuscarProductosPorCategoria(categoriaProducto);

            Assert.NotEmpty(productosPorCategoria);
            Assert.All(productosPorCategoria, p => Assert.Equal(categoriaProducto, p.Categoria));
        }
    }
}
