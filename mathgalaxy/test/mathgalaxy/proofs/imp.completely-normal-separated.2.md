# 删去两个闭包的公共部分
`imp.completely-normal-separated` · 推出 · strong 边 · 根 `../`

`def.completely-normal-space` 完全正规空间 + `def.normal-space` 正规空间 + `def.subspace-topology` 子空间拓扑 → `prop.completely-normal-separated` 完全正规空间的分离集判据

**由分离得到完全正规。** 任取子空间 $H$，其单点仍闭。若 $A,B$ 是 $H$ 中不交闭集，则 $\overline A\cap H=A$ 且 $\overline B\cap H=B$，因为相对闭集是环境闭集与 $H$ 的交。因此 $\overline A\cap B=\overline A\cap H\cap B=A\cap B=\emptyset$，同理 $A\cap\overline B=\emptyset$，即 $A,B$ 是 $X$ 中的一对分离集。把所得开邻域限制到 $H$ 即证 $H$ 正规。
