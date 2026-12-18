# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])

```

You can also install [eslint-plugin-react-x](https://npmx.dev/package/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://npmx.dev/package/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])

```

## Анализ производительности (React DevTools Profiler)

![Профилирование производительности в React DevTools](./lessons/flameGraph.PNG)

### Что изображено на скриншоте

На Flamegraph скрин 1-й коммит из 4 (`1.7s for 1.6ms`),  
соответствует фильтрации списка задач (переключение фильтра на категорию с двумя  
задачами).

1. **`TaskList` (желтая полоса, `1.4ms of 1.6ms`)**:
    - **Причина рендера**: изменилось состояние внутри  
   хука `useTasks` (обновился стейт `filter`).
    - Контейнер перерисовывается, так как подписан на состояние  
   хука `useTasks`.
2. **`TaskListItem` и `TaskCard` (серые блоки под `TaskList`)**:
    - **Результат оптимизации**: оба элемента списка  
   и вложенные в них карточки `TaskCard` *Did not render*.
    - Повторного рендера нет потому, что:
        - `TaskCard` и промежуточный компонент `TaskListItem` обернуты в `React.memo`;
        - `toggleTask` и `removeTask` в хуке `useTasks` мемоизированы `useCallback`;
        - отфильтрованный массив задач в `useTasks` мемоизирован `useMemo`.
3. **`App`, `TaskPage`, `TaskWidget` (верхние серые полосы)**:
    - Родительские компоненты выше `TaskList` не затрагиваются при фильтрации,  
   удалении или переключении статуса задач, так как состояние локализовано  
   внутри `TaskList`.