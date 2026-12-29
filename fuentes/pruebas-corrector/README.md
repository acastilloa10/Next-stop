# Pruebas del corrector

```
node fuentes/pruebas-corrector/medir.mjs                                          # falla si algo empeora
node fuentes/pruebas-corrector/textos.mjs fuentes/pruebas-corrector/textos/d.json v   # ver texto a texto
DD=/ruta/a/otra/data node fuentes/pruebas-corrector/medir.mjs                     # medir otra versión
```

- `frases/`: 1.175 frases con fallos y 380 correctas.
- `textos/a` a `d`: 70 textos enteros con su corrección. `limpios-1` y `limpios-2`: 45 textos sin fallos.
- `minimos.json`: resultados que no pueden bajar.

**Cómo leer los resultados**

- Todos los textos los ha escrito una IA imitando a alumnos españoles. No son de alumnos reales.
- Las reglas se ajustaron mirando `a`, `b`, `c` y los limpios, así que sus porcentajes no dicen cómo irá con un texto nuevo. El único dato a ciegas es `d`.
- `d` deja de servir como prueba a ciegas en cuanto alguien ajuste reglas mirándolo. Entonces hay que escribir otro.
