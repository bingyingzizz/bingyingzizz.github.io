# 先隔开分支值，再延拓单形的提升
`imp.branched-cover-triangulation` · 推出 · strong 边 · 根 `../`

`prop.branched-cover-degree` 分支覆盖的次数与纤维重数 + `thm.rado` Radó 定理 + `def.barycentric-subdivision` 重心重分 + `thm.lifting` 提升定理 + `prop.homeomorphism-criteria` 连续双射的同胚判据 + `def.simplicial-map` 单纯映射 + `lem.subdivision-mesh` 重分网径估计 → `prop.branched-cover-triangulation` 分支覆盖下的适配剖分

**适配剖分。** 由 `prop.branched-cover-degree`，分支值只有有限个。由 `thm.rado` 取 $X$ 的有限单纯剖分。依次将每个尚非顶点的分支值插入其所在单形的相对内部：把该单形从新点向边界锥分，所有含它的单形也按同一分割与其对面作连接。这样公共面上的分割一致。再按 `def.barycentric-subdivision` 作一次重心重分，由 `lem.subdivision-mesh` 识别其实现，每个新单形对应一条面链，至多有一个原顶点，因此至多含一个分支值。

> 续见 proofs/imp.branched-cover-triangulation.2.md
