# 先隔开分支值，再延拓单形的提升
`imp.branched-cover-triangulation` · 推出 · strong 边 · 根 `../`

`prop.branched-cover-degree` 分支覆盖的次数与纤维重数 + `thm.rado` Radó 定理 + `def.barycentric-subdivision` 重心重分 + `thm.lifting` 同伦提升定理 + `prop.homeomorphism-criteria` 连续双射的同胚判据 + `def.simplicial-map` 单纯映射 + `lem.subdivision-realization` 重分实现同胚 + `thm.covering-path-lifting` 道路提升定理 → `prop.branched-cover-triangulation` 分支覆盖下的适配剖分

若去掉了一个顶点，每张截面都连续延拓至该点：在原单形中取充分小的顶点邻域，使其像落在 `prop.branched-cover-degree` 给出的分支值的坐标圆盘内，该圆盘的原像是有限个幂映射模型的不交并。去掉顶点后邻域仍可取为连通的，所以该截面的像落在同一个局部模型中，由 $|z|=|p(z)|^{1/e_q}$（以相应局部坐标表示）知它趋于唯一的 $q$。延拓后截面仍是投影的右逆，故每张闭单形都同胚地投到基底的闭单形。

> 续见 proofs/imp.branched-cover-triangulation.5.md
