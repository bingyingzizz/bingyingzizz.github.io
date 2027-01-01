# 用局部同调生成元构造双覆盖
`imp.orientation-double-cover` · 推出 · strong 边 · 根 `../`

`def.topological-orientability` 拓扑可定向性 + `def.covering-space` 覆叠空间 + `thm.excision` 切除定理 + `cor.contractible-pair-homology` 可缩空间对的同调 + `prop.relative-homology-functoriality` 相对同调的函子性 + `thm.homotopy-invariance` 同伦不变性 + `thm.sphere-homology` 球面的同调 + `thm.mv-homology` Mayer–Vietoris（同调） + `thm.covering-path-lifting` 道路提升定理 → `prop.orientation-double-cover` 定向双覆盖

在两卡重叠处取第一卡内的闭小球 $D$，使它连同略大的同心球都落在两卡中。相同计算给出 $H_n(M,M\setminus D)\cong\mathbb Z$，其生成元限制到 $D$ 内点均给同一坐标方向，因为包住 $D$ 的球面可在避开该点的条件下移动球心并缩小到以该点为心。再在第二卡取内含于 $D$ 的小闭球，经过它的相对群作限制，在中心所得仍为生成元，故在此小球内部相对于第二卡的符号也恒定。因此换图符号局

> 续见 proofs/imp.orientation-double-cover.3.md
