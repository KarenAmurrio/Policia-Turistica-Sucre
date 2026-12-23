/** Configuración de Tailwind. Para regenerar css/styles.css:
 *  npx tailwindcss@3 -i ./css/input.css -o ./css/styles.css --minify
 */
module.exports = {
    content: ['./index.html', './js/**/*.js'],
    theme: {
        extend: {
            colors: {
                'policia-verde-base': '#1C3A27',
                'policia-verde-card': '#254B33',
                'policia-verde-claro': '#2E5B3D',
                'policia-dorado': '#D4AF37',
                'policia-dorado-hover': '#C5A059',
                'fondo-suave': '#EAECE8',
                'b-rojo': '#DA1C24',
                'b-amarillo': '#FFE23E',
                'b-verde': '#007A33'
            }
        }
    }
};
