import { Component, Input } from '@angular/core';
import { TreeNodeInterface } from '../tree-parent/tree-parent';

@Component({
  selector: 'app-tree-node',
  imports: [],
  templateUrl: './tree-node.html',
  styleUrl: './tree-node.scss'
})
export class TreeNode {
@Input() nodes: TreeNodeInterface[] = [];

}
