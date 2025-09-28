import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TreeParent } from './tree-parent';

describe('TreeParent', () => {
  let component: TreeParent;
  let fixture: ComponentFixture<TreeParent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TreeParent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TreeParent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
