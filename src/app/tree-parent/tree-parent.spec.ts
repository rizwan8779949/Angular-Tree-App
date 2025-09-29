import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TreeParent } from './tree-parent';
import { TreeNode } from '../tree-node/tree-node'; // Import TreeNode
import { CommonModule } from '@angular/common';

describe('TreeParent', () => {
  let component: TreeParent;
  let fixture: ComponentFixture<TreeParent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        TreeParent,
        TreeNode,
        CommonModule
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(TreeParent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should build the tree structure correctly', () => {
    expect(component.treeData.name).toBe('a');
    expect(component.treeData.children?.length).toBeGreaterThan(0);
  });

  it('should render the root node', () => {
    const root = fixture.nativeElement.querySelector('li');
    expect(root.textContent).toContain('a');
  });

  it('should render the flat tree in JSON format', () => {
    const jsonPre = fixture.nativeElement.querySelector('pre');
    expect(jsonPre.textContent).toContain('"a":');
  });
});
