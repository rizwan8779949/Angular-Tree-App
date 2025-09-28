import { Component } from '@angular/core';
import { TreeNode } from '../tree-node/tree-node';
import { CommonModule } from '@angular/common';
export interface TreeNodeInterface {
  name: string;
  children?: TreeNodeInterface[];
}

@Component({
  selector: 'app-tree-parent',
  imports: [TreeNode,CommonModule],
  templateUrl: './tree-parent.html',
  styleUrl: './tree-parent.scss'
})
export class TreeParent {
treeData: TreeNodeInterface = {
    name: 'a',
    children: [] 
  };

  flatTree: { [key: string]: string[] } = {
    "a": ["b", "c"],
    "b": ["d", "e"],
    "c": ["f", "g"],
    "e": ["h", "i"],
    "f": ["j", "k"]
  };

  ngOnInit() {
    this.treeData.children = this.buildTree("a")??[];
  }

  buildTree(node: string): TreeNodeInterface[] {
    const children = this.flatTree[node] || [];
    return children.map(child => ({
      name: child,
      children: this.buildTree(child)
    }));
  }

}
