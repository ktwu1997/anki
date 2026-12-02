// Copyright: Anki Software, LLC and contributors
// License: GNU AGPL, version 3 or later; http://www.gnu.org/licenses/agpl.html

import { expect, test } from "./fixtures";
import { editableField } from "./helpers";

test("alignment buttons highlight the applied alignment on the first click", async ({ editor }) => {
    const field = editableField(editor, 0);
    await field.fill("abc");
    await field.press("ControlOrMeta+a");
    await editor.getByTitle("Alignment", { exact: true }).click();

    const center = editor.getByTitle("Center", { exact: true });
    const right = editor.getByTitle("Align right", { exact: true });
    await center.click();
    await expect(center).toHaveClass(/\bactive\b/);

    await right.click();
    await expect(right).toHaveClass(/\bactive\b/);
    await expect(center).not.toHaveClass(/\bactive\b/);
});
