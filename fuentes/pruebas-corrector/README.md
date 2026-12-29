# Pruebas del corrector

```
node fuentes/pruebas-corrector/medir.mjs                                          # falla si algo empeora
node fuentes/pruebas-corrector/textos.mjs fuentes/pruebas-corrector/textos/d.json v   # ver texto a texto
DD=/ruta/a/otra/data node fuentes/pruebas-corrector/medir.mjs                     # medir otra versión
```

- `frases/`: 1.175 frases con fallos y 380 correctas.
- `textos/a` a `d`: 70 textos enteros con su corrección. `limpios-1` y `limpios-2`: 45 textos sin fallos.
- `frases/regresiones.json`: frases que no se deben tocar (`igual`), que solo admiten un aviso (`aviso`) o que deben quedar exactamente así (`cambia`). Falla con una sola rota.
- `minimos.json`: resultados que no pueden bajar.

**Cómo leer los resultados**

- Todos los textos los ha escrito una IA imitando a alumnos españoles. No son de alumnos reales.
- **Ningún grupo sirve ya como prueba a ciegas.** Las reglas se ajustaron mirando `a`, `b`, `c` y los limpios. `d` se midió a ciegas una vez y, desde que se ha inspeccionado, es de desarrollo y regresión como los demás. Para decir cómo irá con un texto nuevo hay que escribir otro, y no guardarlo aquí hasta haberlo medido.
- Cada cambio del corrector cuenta como mucho para **un** arreglo de la referencia, y al revés. Un cambio pegado a un arreglo, pero que no lo toca, es un cambio que sobra.
- «Con alarma» es el número de textos sin fallos que reciben al menos una corrección firme, de los que hay en `textos`.

**Presente detrás de un pasado**

*I found a new job and I get more sleep* es correcto. En `and / but / so + sujeto + presente` solo se corrige si algo lo sitúa en el pasado (*then*, *yesterday* o un viaje con fecha) y el verbo no es de estado ni lleva una señal de presente (*every*, *still*, *it*…). En los demás casos sale un aviso y el texto no se toca. Sigue fallando cuando hay fecha y nada delata el presente: *We stayed in a hotel last year and we go back in May*.
