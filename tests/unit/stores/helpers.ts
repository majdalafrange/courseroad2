/** Setup shared by the store specs. Not a spec: vitest only collects
 *  *.spec.ts. */

import { createPinia, setActivePinia } from "pinia";
import { toast } from "../../../src/design/toast";
import type { CatalogView } from "../../../src/lib/types";
import { useCourseDataStore } from "../../../src/stores/courseData";
import { chainCatalog } from "../lib/fixtures";

/** A new Pinia, and no toasts left over from the last test: the toast
 *  state is module-level, so a new Pinia alone does not clear it. */
export function freshPinia(): void {
  setActivePinia(createPinia());
  for (const t of [...toast.state.toasts]) {
    toast.dismiss(t.id);
  }
}

/** Puts a catalog into the course data store (the chain by default) and
 *  returns the store. */
export function loadCatalog(
  catalog: CatalogView = chainCatalog(),
): ReturnType<typeof useCourseDataStore> {
  const courseData = useCourseDataStore();
  courseData.subjectsInfo = catalog.subjectsInfo;
  courseData.subjectsIndex = catalog.subjectsIndex;
  return courseData;
}
