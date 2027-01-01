# 用局部同调生成元构造双覆盖
`imp.orientation-double-cover` · 推出 · strong 边 · 根 `../`

`def.topological-orientability` 拓扑可定向性 + `def.covering-space` 覆叠空间 + `thm.excision` 切除定理 + `cor.contractible-pair-homology` 可缩空间对的同调 + `prop.relative-homology-functoriality` 相对同调的函子性 + `thm.homotopy-invariance` 同伦不变性 + `thm.sphere-homology` 球面的同调 + `thm.mv-homology` Mayer–Vietoris（同调） + `thm.covering-path-lifting` 道路提升定理 → `prop.orientation-double-cover` 定向双覆盖

**反射的符号。** 当 $n=1$ 时，反射交换 $S^0$ 的两点，使两点之差变号。若 $n\ge2$，在 $S^{n-1}$ 上取分别去掉被反转坐标方向两极的开覆盖 $U,V$。两块可缩，故由 `thm.mv-homology`，约化连接同态为同构。将小闭链写成 $a+b$，两项分别在 $U,V$ 内，其连接像由 $\partial a$ 代表。反射 $r$ 交换两块，反射后第一项变为 $r_\# b$，边界为 $-r_\#\partial a$。在交集上，向赤道的形变收缩与反射交换，且反射

> 续见 proofs/imp.orientation-double-cover.6.md
