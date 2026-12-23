import { resolveDependencies, type RuntimeCompatibility } from "./dependency-resolver.ts";
import { parseManifestJson, type ModManifest } from "./manifest.ts";
import { validateModStyles } from "./style-extension.ts";

export interface ModUpdateCheck {
  installed: ModManifest;
  manifestJson: string;
  styles: string | null;
  runtime: RuntimeCompatibility;
}

/**
 * Checks a downloaded package before it replaces the installed version.
 * Throws when this launcher could not load it. Pinned dependencies are not checked,
 * because they may be updated in the same run.
 */
export function checkModUpdate({ installed, manifestJson, styles, runtime }: ModUpdateCheck): {
  addedPermissions: string[];
} {
  const parsed = parseManifestJson(manifestJson);
  if (parsed.ok === false) {
    const issues = parsed.issues.map(({ path, message }) => `${path}: ${message}`).join("; ");
    throw new Error(`The update was not installed because its manifest is invalid. ${issues}`);
  }
  if (styles) {
    const stylesheet = validateModStyles(styles);
    if (stylesheet.ok === false) throw new Error(`The update was not installed. ${stylesheet.message}`);
  }
  const incompatible = resolveDependencies([parsed.manifest], runtime).issues.find(
    (issue) => issue.code === "incompatible",
  );
  if (incompatible) throw new Error(`The update was not installed. ${incompatible.message}`);

  return {
    addedPermissions: parsed.manifest.permissions.filter(
      (permission) => !installed.permissions.includes(permission),
    ),
  };
}
