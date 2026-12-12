import { CanDeactivateFn } from '@angular/router';

export interface HasUnsavedChanges { hasUnsavedChanges(): boolean; }

/** CanDeactivate : demande confirmation si un formulaire modifié n'a pas été enregistré. */
export const unsavedChangesGuard: CanDeactivateFn<HasUnsavedChanges> = c =>
  !c.hasUnsavedChanges() || confirm('Vous avez des modifications non enregistrées. Quitter la page ?');
