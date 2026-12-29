# 在一个紧邻域中缩小开集
`imp.lch-compact-neighborhood-base` · 推出 · strong 边 · 根 `../`

`def.locally-compact-space` 局部紧空间 + `def.hausdorff` Hausdorff 空间 + `prop.compact-basic-operations` 紧性的基本操作 + `prop.compact-hausdorff-normal` 紧 Hausdorff 空间正规 + `prop.normal-locally-closed` 正规空间的邻域里有闭邻域 → `prop.lch-compact-neighborhood-base` 局部紧 Hausdorff 空间的紧邻域基

取 $x$ 的紧邻域 $K$，再取 $X$ 中的开集 $V$ 使 $x\in V\subseteq K\cap U$。由 `prop.compact-hausdorff-normal`，紧 Hausdorff 子空间 $K$ 正规。由于 $V$ 在 $K$ 中也开，按 `prop.normal-locally-closed`，$x$ 在 $K$ 中有闭邻域 $L\subseteq V$。由 `prop.compact-basic-operations`，$L$ 作为 $K$ 的闭子集是紧的。最后要从相对邻域回到原空间。由子空间拓扑的定义，有 $X$ 中的开集 $W$ 满足 $x\in W$ 且 $W\cap K\subseteq L$，于是 $x\in W\cap V\subseteq L$。这说明 $L$ 在 $X$ 中也是邻域。
