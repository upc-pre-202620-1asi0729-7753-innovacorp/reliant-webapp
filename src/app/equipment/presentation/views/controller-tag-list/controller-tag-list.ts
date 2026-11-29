import {Component, computed, inject, signal} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {toSignal} from '@angular/core/rxjs-interop';
import {map} from 'rxjs';
import {FormsModule} from '@angular/forms';
import {MatTableModule} from '@angular/material/table';
import {MatButtonModule} from '@angular/material/button';
import {MatIconModule} from '@angular/material/icon';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatInputModule} from '@angular/material/input';
import {MatSelectModule} from '@angular/material/select';
import {MatProgressSpinner} from '@angular/material/progress-spinner';
import {MatTooltipModule} from '@angular/material/tooltip';
import {TranslatePipe} from '@ngx-translate/core';
import {EquipmentStore} from '../../../application/equipment.store';
import {ControllerTag, ImportedTag, TagRole} from '../../../domain/model/controller-tag.entity';

/**
 * Tag catalog of a controller (US10) and confirmation of each mapping (US11). The catalog is pasted as the controller
 * exports it (CSV `tag,type,description` or a JSON array); the platform normalizes types and proposes roles.
 */
@Component({
  selector: 'app-controller-tag-list',
  imports: [FormsModule, MatTableModule, MatButtonModule, MatIconModule, MatFormFieldModule, MatInputModule, MatSelectModule, MatProgressSpinner, MatTooltipModule, TranslatePipe],
  templateUrl: './controller-tag-list.html',
  styleUrl: './controller-tag-list.css'
})
export class ControllerTagList {
  readonly store = inject(EquipmentStore);
  #route = inject(ActivatedRoute);
  #router = inject(Router);

  readonly systemId = toSignal(this.#route.params.pipe(map(p => +p['id'])), {initialValue: 0});
  readonly controllerId = toSignal(this.#route.params.pipe(map(p => +p['controllerId'])), {initialValue: 0});
  readonly system = computed(() => this.store.getHvofSystemById(this.systemId())());
  readonly controller = computed(() => this.store.getControllerById(this.controllerId())());
  readonly subsystems = computed(() => this.store.subsystemsOf(this.systemId())());
  readonly parameters = computed(() => this.store.parametersOf(this.systemId())());

  readonly roles: TagRole[] = ['ANALOG_READING', 'STATUS_FLAG', 'RECIPE_NUMBER', 'SPRAY_ACTIVE', 'OTHER'];
  readonly columns = ['tagName', 'dataType', 'role', 'subsystem', 'parameter', 'unit', 'status', 'actions'];
  readonly catalogText = signal('');
  readonly parseError = signal<string | null>(null);

  /** Local edits per tag until the user confirms them. */
  readonly drafts = new Map<number, {role: TagRole; subsystemId: number | null; parameter: string | null; unitSymbol: string | null}>();

  constructor() {
    this.store.loadControllerTags(this.systemId(), this.controllerId());
  }

  draftOf(tag: ControllerTag) {
    let draft = this.drafts.get(tag.id);
    if (!draft) {
      draft = {role: tag.role, subsystemId: tag.subsystemId, parameter: tag.parameter, unitSymbol: tag.unitSymbol};
      this.drafts.set(tag.id, draft);
    }
    return draft;
  }

  importCatalog() {
    this.parseError.set(null);
    const text = this.catalogText().trim();
    if (!text) return;
    let tags: ImportedTag[];
    try {
      tags = text.startsWith('[') ? this.#fromJson(text) : this.#fromCsv(text);
    } catch (e) {
      this.parseError.set(e instanceof Error ? e.message : 'Invalid catalog');
      return;
    }
    if (tags.length === 0) {
      this.parseError.set('Empty catalog');
      return;
    }
    this.drafts.clear();
    this.store.importControllerTags(this.systemId(), this.controllerId(), tags);
    this.catalogText.set('');
  }

  confirm(tag: ControllerTag) {
    const d = this.draftOf(tag);
    const analog = d.role === 'ANALOG_READING';
    this.store.confirmTagMapping(this.systemId(), this.controllerId(), tag.id, {
      role: d.role,
      subsystemId: analog || d.role === 'STATUS_FLAG' ? d.subsystemId : null,
      parameter: analog ? d.parameter : null,
      unitSymbol: analog ? d.unitSymbol : null
    });
    this.drafts.delete(tag.id);
  }

  canConfirm(tag: ControllerTag): boolean {
    const d = this.draftOf(tag);
    if (d.role !== 'ANALOG_READING') return true;
    return !!d.parameter && !!d.unitSymbol?.trim();
  }

  subsystemAlias(id: number | null): string {
    return this.subsystems().find(s => s.id === id)?.alias ?? '';
  }

  back() {
    this.#router.navigate(['equipment/hvof-systems', this.systemId()]).then();
  }

  #fromJson(text: string): ImportedTag[] {
    const rows = JSON.parse(text) as Record<string, string>[];
    return rows.map(r => ({
      tagName: String(r['tagName'] ?? r['name'] ?? r['tag'] ?? '').trim(),
      dataType: String(r['dataType'] ?? r['type'] ?? '').trim(),
      description: String(r['description'] ?? '').trim()
    })).filter(t => t.tagName && t.dataType);
  }

  #fromCsv(text: string): ImportedTag[] {
    return text.split(/\r?\n/).map(l => l.trim()).filter(l => l && !/^(tag|name)\s*[,;]/i.test(l)).map(line => {
      const [tagName = '', dataType = '', ...rest] = line.split(/[,;\t]/).map(c => c.trim().replace(/^"|"$/g, ''));
      return {tagName, dataType, description: rest.join(', ')};
    }).filter(t => t.tagName && t.dataType);
  }
}
