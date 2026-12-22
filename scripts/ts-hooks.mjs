// Node module-resolution hook: lets tests import the app's TypeScript with extensionless relative imports.
export async function resolve(specifier, context, nextResolve) {
  try {
    return await nextResolve(specifier, context);
  } catch (err) {
    if (specifier.startsWith(".") && !/\.[a-z]+$/i.test(specifier)) {
      try { return await nextResolve(specifier + ".ts", context); } catch { /* fall through */ }
    }
    throw err;
  }
}
