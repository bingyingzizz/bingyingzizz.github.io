# 紧性使到有限离散集的连续映射经有限阶段分解
`imp.profinite-sets-spaces` · 推出 · strong 边 · 根 `../`

`def.pro-object` Pro-对象 + `def.profinite` 投射有限空间 + `prop.filtered-finite-cocones` 滤过性的有限余锥判据 + `thm.tykhonov` Tychonoff 定理 + `prop.compact-fip` 紧性的有限交判据 + `thm.stone-profinite` Stone ⟺ 投射有限 + `thm.equivalence-criterion` 等价函子的判据 → `prop.profinite-sets-spaces` 投射有限集即投射有限空间

**极限是投射有限空间。** 由 `thm.tykhonov`，乘积 $\prod_iE_i$ 紧，它又是 Hausdorff 空间。$E$ 由相容等式确定，是其中的闭子空间，故紧，有限个坐标的柱集给出 $E$ 的闭开基。对有限坐标集 $F$，记 $E_F$ 为 $E$ 在 $\prod_{i\in F}E_i$ 中的投影像，它是有限集。这些 $E_F$ 按 $F$ 的包含关系组成有向逆系统，其逆极限就是 $E$，因为有限投影都落在 $E_F$ 中的元组属于 $E$ 的闭包，也就属于 $E$。

> 续见 proofs/imp.profinite-sets-spaces.3.md
