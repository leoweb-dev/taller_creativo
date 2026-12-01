/* Catálogo de imágenes del Taller Creativo.
 *
 * Cómo agregar imágenes (por ejemplo de OpenGameArt, Kenney.nl u OpenClipart):
 *   1) Copia el archivo (PNG, JPG, SVG o WebP) a la carpeta img/
 *   2) Agrega una línea en la lista de abajo con su nombre, archivo, autor y licencia.
 *
 * Ejemplo:
 *   { nombre: 'Árbol', archivo: 'img/arbol.png', autor: 'Kenney', licencia: 'CC0', fuente: 'https://kenney.nl' },
 *
 * Revisa la licencia de cada recurso. Algunas (como CC-BY) exigen mencionar al autor;
 * por eso conviene anotar autor, licencia y fuente de cada imagen (ver img/LEEME.md).
 */
const CATEGORIAS_IMAGENES = [
  { id: 'animales', nombre: '🐾 Animales' },
  { id: 'naturaleza', nombre: '🌿 Naturaleza' },
  { id: 'fantasia', nombre: '✨ Fantasía' },
  { id: 'festivo', nombre: '🎄 Festivo' },
  { id: 'otros', nombre: '📦 Otros' }
];

const CATALOGO_IMAGENES = [
  { nombre: 'Oso', archivo: 'img/bear.png', categoria: 'animales' },
  { nombre: 'Búfalo', archivo: 'img/buffalo.png', categoria: 'animales' },
  { nombre: 'Pollito', archivo: 'img/chick.png', categoria: 'animales' },
  { nombre: 'Gallina', archivo: 'img/chicken.png', categoria: 'animales' },
  { nombre: 'Vaca', archivo: 'img/cow.png', categoria: 'animales' },
  { nombre: 'Cocodrilo', archivo: 'img/crocodile.png', categoria: 'animales' },
  { nombre: 'Perro', archivo: 'img/dog.png', categoria: 'animales' },
  { nombre: 'Pato', archivo: 'img/duck.png', categoria: 'animales' },
  { nombre: 'Elefante', archivo: 'img/elephant.png', categoria: 'animales' },
  { nombre: 'Rana', archivo: 'img/frog.png', categoria: 'animales' },
  { nombre: 'Jirafa', archivo: 'img/giraffe.png', categoria: 'animales' },
  { nombre: 'Cabra', archivo: 'img/goat.png', categoria: 'animales' },
  { nombre: 'Gorila', archivo: 'img/gorilla.png', categoria: 'animales' },
  { nombre: 'Hipopótamo', archivo: 'img/hippo.png', categoria: 'animales' },
  { nombre: 'Caballo', archivo: 'img/horse.png', categoria: 'animales' },
  { nombre: 'Mono', archivo: 'img/monkey.png', categoria: 'animales' },
  { nombre: 'Alce', archivo: 'img/moose.png', categoria: 'animales' },
  { nombre: 'Narval', archivo: 'img/narwhal.png', categoria: 'animales' },
  { nombre: 'Búho', archivo: 'img/owl.png', categoria: 'animales' },
  { nombre: 'Panda', archivo: 'img/panda.png', categoria: 'animales' },
  { nombre: 'Loro', archivo: 'img/parrot.png', categoria: 'animales' },
  { nombre: 'Pingüino', archivo: 'img/penguin.png', categoria: 'animales' },
  { nombre: 'Cerdo', archivo: 'img/pig.png', categoria: 'animales' },
  { nombre: 'Conejo', archivo: 'img/rabbit.png', categoria: 'animales' },
  { nombre: 'Rinoceronte', archivo: 'img/rhino.png', categoria: 'animales' },
  { nombre: 'Perezoso', archivo: 'img/sloth.png', categoria: 'animales' },
  { nombre: 'Serpiente', archivo: 'img/snake.png', categoria: 'animales' },
  { nombre: 'Morsa', archivo: 'img/walrus.png', categoria: 'animales' },
  { nombre: 'Ballena', archivo: 'img/whale.png', categoria: 'animales' },
  { nombre: 'Cebra', archivo: 'img/zebra.png', categoria: 'animales' },
  { nombre: 'Corona festiva', archivo: 'img/1291772974.svg', categoria: 'festivo' },
  { nombre: 'Estrella festiva', archivo: 'img/1543178378.svg', categoria: 'festivo' },
  { nombre: 'Papá Noel con árbol', archivo: 'img/cheerful-santa-claus-holding-a-small-christmas-tre.svg', categoria: 'festivo' },
  { nombre: 'Corona de Navidad', archivo: 'img/Christmas Wreath.svg', categoria: 'festivo' },
  { nombre: 'Árbol con regalos', archivo: 'img/Christmas-Tree-And-Presents-Illustration.svg', categoria: 'festivo' },
  { nombre: 'Dibujar un árbol navideño', archivo: 'img/Drawing a Christmas Tree.svg', categoria: 'festivo' },
  { nombre: 'Árbol de Navidad', archivo: 'img/elka.svg', categoria: 'festivo' },
  { nombre: 'Feliz Navidad', archivo: 'img/Merry Christmas.svg', categoria: 'festivo' },
  { nombre: 'Muñeco de nieve', archivo: 'img/johnny-automatic-snowman.svg', categoria: 'festivo' },
  { nombre: 'Trineo de Papá Noel', archivo: 'img/Santas-Sleigh.svg', categoria: 'festivo' },
  { nombre: 'Gorro de Papá Noel', archivo: 'img/TheresaKnott-Santa-Hat.svg', categoria: 'festivo' },
  { nombre: 'Árbol navideño a color', archivo: 'img/xmas-tree-colour.svg', categoria: 'festivo' },
];
