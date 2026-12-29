# 用有限子覆盖将外点与紧集分开
`imp.hausdorff-compact-closed` · 推出 · strong 边 · 根 `../`

`def.hausdorff` Hausdorff 空间 + `def.compact` 紧 + `def.subspace-topology` 子空间拓扑 → `prop.hausdorff-compact-closed` Hausdorff 空间的紧子集闭

固定 $x\notin K$。考虑所有与 $x$ 的某个开邻域不交的开集。由 Hausdorff 性，这些开集覆盖 $K$，故限制到 $K$ 后可取有限子覆盖。相应的有限个 $x$ 的开邻域之交仍是开邻域，且不交于 $K$。因此补集开。
