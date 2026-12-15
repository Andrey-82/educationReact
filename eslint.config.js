import js from "@eslint/js";
import globals from "globals";
import react from "eslint-plugin-react";
import reactHooks from "eslint-plugin-react-hooks";
import jsxA11y from "eslint-plugin-jsx-a11y";
import importPlugin from "eslint-plugin-import";
import boundaries from "eslint-plugin-boundaries";
import tseslint from "typescript-eslint";
import prettier from "eslint-config-prettier";

export default [
    {
        ignores: ["dist/**", "node_modules/**"],
    },

    js.configs.recommended,

    {
        files: ["**/*.{ts,tsx}"],

        languageOptions: {
            parser: tseslint.parser,
            ecmaVersion: "latest",
            sourceType: "module",
            globals: {
                ...globals.browser,
                ...globals.es2020,
            },
            parserOptions: {
                projectService: true,
                tsconfigRootDir: import.meta.dirname,
            },
        },

        plugins: {
            "@typescript-eslint": tseslint.plugin,
            react,
            "react-hooks": reactHooks,
            "jsx-a11y": jsxA11y,
            import: importPlugin,
            boundaries,
        },

        settings: {
            react: {
                version: "detect",
            },
            "import/resolver": {
                typescript: {
                    alwaysTryTypes: true,
                    project: "./tsconfig.json",
                    noWarnOnMultipleProjects: true,
                },
                node: true,
            },
            "boundaries/elements": [
                { type: "shared", pattern: "src/shared/*" },
                { type: "entities", pattern: "src/entities/*" },
                { type: "features", pattern: "src/features/*" },
                { type: "widgets", pattern: "src/widgets/*" },
                { type: "pages", pattern: "src/pages/*" },
                { type: "app", pattern: "src/app/*" },
            ],
            "boundaries/legacy-warnings": false,
        },

        rules: {
            ...tseslint.configs.recommended.rules,
            ...react.configs.recommended.rules,
            ...react.configs["jsx-runtime"].rules,
            ...reactHooks.configs.recommended.rules,
            ...jsxA11y.configs.recommended.rules,
            ...importPlugin.configs.recommended.rules,
            ...importPlugin.configs.typescript.rules,

            // Отключаем стандартное JS-правило, так как включено @typescript-eslint/no-unused-vars
            "no-unused-vars": "off",

            // Обновленный синтаксис правила для boundaries v7
            "boundaries/dependencies": [
                "error",
                {
                    default: "disallow",
                    policies: [
                        {
                            from: { element: { type: "features" } },
                            allow: [
                                { to: { element: { type: "shared" } } },
                                { to: { element: { type: "entities" } } },
                            ],
                        },
                        {
                            from: { element: { type: "entities" } },
                            allow: [{ to: { element: { type: "shared" } } }],
                        },
                        {
                            from: { element: { type: "widgets" } },
                            allow: [
                                { to: { element: { type: "shared" } } },
                                { to: { element: { type: "features" } } },
                                { to: { element: { type: "entities" } } },
                            ],
                        },
                        {
                            from: { element: { type: "pages" } },
                            allow: [
                                { to: { element: { type: "widgets" } } },
                                { to: { element: { type: "features" } } },
                                { to: { element: { type: "entities" } } },
                                { to: { element: { type: "shared" } } },
                            ],
                        },
                        // Разрешаем слою app импортировать всё нижележащее
                        {
                            from: { element: { type: "app" } },
                            allow: [
                                { to: { element: { type: "pages" } } },
                                { to: { element: { type: "widgets" } } },
                                { to: { element: { type: "features" } } },
                                { to: { element: { type: "entities" } } },
                                { to: { element: { type: "shared" } } },
                            ],
                        },
                    ],
                },
            ],
        },
    },

    prettier,
];
