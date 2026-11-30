import {Component, computed, inject} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {toSignal} from '@angular/core/rxjs-interop';
import {map} from 'rxjs';
import {MatTabsModule} from '@angular/material/tabs';
import {MatMenuModule} from '@angular/material/menu';
import {MatDialog} from '@angular/material/dialog';
import {MatTooltipModule} from '@angular/material/tooltip';
import {DerivedParametersDialog} from '../../components/derived-parameters-dialog/derived-parameters-dialog';
import {DerivedParameter, Recipe} from '../../../domain/model/recipe.entity';
import {SystemSessionHistory} from '../../../../process-monitoring/presentation/components/system-session-history/system-session-history';
import {HvofSystemStatus} from '../../../domain/model/hvof-system.entity';
import {MatTableModule} from '@angular/material/table';
import {MatButtonModule} from '@angular/material/button';
import {MatIconModule} from '@angular/material/icon';
import {MatChipsModule} from '@angular/material/chips';
import {TranslatePipe} from '@ngx-translate/core';
import {EquipmentStore} from '../../../application/equipment.store';
import {
  MatAccordion,
  MatExpansionPanel,
  MatExpansionPanelDescription,
  MatExpansionPanelHeader, MatExpansionPanelTitle
} from '@angular/material/expansion';
import {MatExpansionModule} from '@angular/material/expansion';

@Component({
  selector: 'app-hvof-system-detail',
  imports: [MatTabsModule, MatMenuModule, MatTooltipModule, SystemSessionHistory, MatTableModule, MatButtonModule, MatIconModule, MatChipsModule, TranslatePipe, MatAccordion, MatExpansionPanel, MatExpansionPanelHeader, MatExpansionPanelTitle, MatExpansionPanelDescription],
  templateUrl: './hvof-system-detail.html',
  styleUrl: './hvof-system-detail.css'
})
export class HvofSystemDetail {
  readonly store = inject(EquipmentStore);
  #route = inject(ActivatedRoute);
  #router = inject(Router);
  #dialog = inject(MatDialog);

  readonly systemId = toSignal(this.#route.params.pipe(map(p => +p['id'])), {initialValue: 0});
  readonly system = computed(() => this.store.getHvofSystemById(this.systemId())());
  readonly controllers = computed(() => this.store.controllersOf(this.systemId())());
  readonly subsystems = computed(() => this.store.subsystemsOf(this.systemId())());

  controllerColumns = ['controllerNumber', 'deviceType', 'manufacturer', 'model', 'ipAddress', 'protocols', 'actions'];
  readonly statuses: HvofSystemStatus[] = ['ACTIVE', 'MAINTENANCE', 'OUT_OF_SERVICE'];

  readonly recipes = computed(() => this.store.recipesOf(this.systemId())());
  recipeColumns = ['recipeNumber', 'name', 'powderSpecification', 'status', 'parameters', 'derived', 'actions'];

  newRecipe() {
    this.#router.navigate(['equipment/hvof-systems', this.systemId(), 'recipes', 'new']).then();
  }


  editDerivedParameters(recipe: Recipe) {
    this.#dialog.open(DerivedParametersDialog, {data: recipe, width: '860px', maxWidth: '95vw'}).afterClosed()
      .subscribe((derived: DerivedParameter[] | undefined) => {
        if (derived) this.store.defineDerivedParameters(recipe.id, derived);
      });
  }

  publishRecipe(recipeId: number) {
    this.store.publishRecipe(recipeId);
  }

  back() {
    this.#router.navigate(['equipment/hvof-systems']).then();
  }

  changeStatus(status: HvofSystemStatus) {
    if (this.system()?.status !== status) this.store.changeHvofSystemStatus(this.systemId(), status);
  }

  openTags(controllerId: number) {
    this.#router.navigate(['equipment/hvof-systems', this.systemId(), 'controllers', controllerId, 'tags']).then();
  }

  newController() {
    this.#router.navigate(['equipment/hvof-systems', this.systemId(), 'controllers', 'new']).then();
  }



  newSubsystem() {
    this.#router.navigate(['equipment/hvof-systems', this.systemId(), 'subsystems', 'new']).then();
  }



}
