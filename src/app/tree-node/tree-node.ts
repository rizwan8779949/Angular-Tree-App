import { Component, Input } from '@angular/core';
import { TreeNodeInterface } from '../tree-parent/tree-parent';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-tree-node',
  imports: [CommonModule],
  templateUrl: './tree-node.html',
  styleUrl: './tree-node.scss'
})
export class TreeNode {
@Input() nodes: TreeNodeInterface[] = [];

}
