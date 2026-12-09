# Cómo contribuir a Lab Animaciones

## Estrategia de ramas

```
main ──●────────────●────────────●────────────●   (versiones estables, con tag)
        \          / \          / \          /
dev  ────●──●──●──●───●──●──●──●───●──●──●──●     (integración)
          \  /  \  /   \  /  \  /   \  /  \  /
features/* ●●    ●●     ●●    ●●     ●●    ●●     (una rama por funcionalidad o etapa)
```

| Rama | Uso |
| :--- | :--- |
| `main` | Solo versiones estables. Cada merge desde `dev` lleva un tag `vX.Y.Z`. |
| `dev` | Rama de integración. Aquí se unen las ramas `features/*` terminadas. |
| `features/<nombre>` | Una funcionalidad, etapa de estudio o módulo. Sale de `dev` y vuelve a `dev`. |

### Flujo de trabajo

```bash
git checkout dev
git pull
git checkout -b features/mi-funcionalidad
# ... commits ...
git push -u origin features/mi-funcionalidad
# Integración en dev con merge --no-ff
```

Para publicar una versión: merge de `dev` a `main` con `--no-ff` y tag anotado `vX.Y.Z`.

## Convención de commits

```
feat(<pantalla>): <explicación>   # nueva funcionalidad o contenido
fix(<pantalla>): <explicación>    # corrección de un error
```

- El alcance (`<pantalla>`) es obligatorio: `proyecto`, `interfaz`, `estilos`, `motor`, `etapa-01`..`etapa-10`, `instalador`, `docs`, `release`...
- Explicación corta, en español y en minúsculas.

Ejemplos:

```
feat(etapa-01): agrega nivel 4 - rompe la fisica con cubic-bezier
fix(motor): corrige reinicio del temporizador al cambiar de nivel
```
