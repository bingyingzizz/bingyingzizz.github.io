# 先隔开分支值，再延拓单形的提升
`imp.branched-cover-triangulation` · 推出 · strong 边 · 根 `../`

`prop.branched-cover-degree` 分支覆盖的次数与纤维重数 + `thm.rado` Radó 定理 + `def.barycentric-subdivision` 重心重分 + `thm.lifting` 同伦提升定理 + `prop.homeomorphism-criteria` 连续双射的同胚判据 + `def.simplicial-map` 单纯映射 + `lem.subdivision-realization` 重分实现同胚 + `thm.covering-path-lifting` 道路提升定理 → `prop.branched-cover-triangulation` 分支覆盖下的适配剖分

**拼成剖分。** 将底顶点的全部原像作为顶点。正维单形的提升限制到任一正维面时，按道路提升唯一性正是该面的一个提升。这些提升在公共面上相容。若两张提升在公共面中某个非分支值的上方相交，则由提升唯一性在该面上一致；否则至多共享一个位于分支值上方的顶点（该顶点未必分歧）。每个正维单形至少有一个不属于 $B$ 的顶点，故同一底单形的不同提升有不同顶点集。各提升的顶点集因此组

> 续见 proofs/imp.branched-cover-triangulation.6.md
