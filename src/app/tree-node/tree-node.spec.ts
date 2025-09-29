import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TreeNode } from './tree-node';
import { TreeNodeInterface } from '../tree-parent/tree-parent';

const mockData: TreeNodeInterface[] = [
  {
    name: 'Parent 1',
    children: [
      { name: 'Child 1.1', children: [] },
      {
        name: 'Child 1.2',
        children: [{ name: 'Grandchild 1.2.1', children: [] }],
      },
    ],
  },
  {
    name: 'Parent 2',
    children: [],
  },
];

describe('TreeNode Component', () => {
  let component: TreeNode;
  let fixture: ComponentFixture<TreeNode>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TreeNode], // since it's standalone
    }).compileComponents();

    fixture = TestBed.createComponent(TreeNode);
    component = fixture.componentInstance;
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should render tree nodes correctly', () => {
    component.nodes = mockData;
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;

    const listItems = compiled.querySelectorAll('li');
    expect(listItems.length).toBe(5);

    expect(compiled.textContent).toContain('Parent 1');
    expect(compiled.textContent).toContain('Child 1.1');
    expect(compiled.textContent).toContain('Child 1.2');
    expect(compiled.textContent).toContain('Grandchild 1.2.1');
    expect(compiled.textContent).toContain('Parent 2');
  });
});
