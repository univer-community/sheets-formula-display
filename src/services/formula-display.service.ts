import { BehaviorSubject, distinctUntilChanged, map, of, startWith, switchMap } from "rxjs";
import { Disposable, Inject, IUniverInstanceService, UniverInstanceType } from "@univerjs/core";
import type { Workbook } from "@univerjs/core";

export class FormulaDisplayService extends Disposable {
  private readonly _states = new Map<string, BehaviorSubject<boolean>>();

  constructor(@Inject(IUniverInstanceService) private readonly _univerInstanceService: IUniverInstanceService) {
    super();

    this.disposeWithMe(
      this._univerInstanceService
        .getTypeOfUnitDisposed$<Workbook>(UniverInstanceType.UNIVER_SHEET)
        .subscribe((workbook) => {
          this._deleteSubject(workbook.getUnitId());
        }),
    );
  }

  override dispose(): void {
    this._states.forEach((state$) => state$.complete());
    this._states.clear();
    super.dispose();
  }

  get(unitId: string): boolean {
    return this._ensureSubject(unitId).getValue();
  }

  set(unitId: string, visible: boolean): void {
    const state$ = this._ensureSubject(unitId);
    if (state$.getValue() !== visible) {
      state$.next(visible);
    }
  }

  toggle(unitId: string): boolean {
    const next = !this.get(unitId);
    this.set(unitId, next);
    return next;
  }

  watch(unitId: string) {
    return this._ensureSubject(unitId).asObservable().pipe(distinctUntilChanged());
  }

  currentWorkbookDisplay$() {
    return this._univerInstanceService.getCurrentTypeOfUnit$<Workbook>(UniverInstanceType.UNIVER_SHEET).pipe(
      startWith(null),
      map((workbook) => workbook?.getUnitId() ?? null),
      distinctUntilChanged(),
      switchMap((unitId) => (unitId ? this.watch(unitId) : of(false))),
      distinctUntilChanged(),
    );
  }

  private _ensureSubject(unitId: string) {
    let state$ = this._states.get(unitId);

    if (!state$) {
      state$ = new BehaviorSubject<boolean>(false);
      this._states.set(unitId, state$);
    }

    return state$;
  }

  private _deleteSubject(unitId: string): void {
    const state$ = this._states.get(unitId);

    if (!state$) {
      return;
    }

    state$.complete();
    this._states.delete(unitId);
  }
}
