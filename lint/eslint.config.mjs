import hooks from "eslint-plugin-react-hooks";

export default [
  {
    files: ["**/*.jsx"],
    languageOptions: {
      ecmaVersion: 2024,
      sourceType: "module",
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    plugins: { "react-hooks": hooks },
    rules: {
      "react-hooks/exhaustive-deps": "warn",
      "react-hooks/refs": "error",
    },
  },
];
