# 紧性使到有限离散集的连续映射经有限阶段分解
`imp.profinite-sets-spaces` · 推出 · strong 边 · 根 `../`

`def.pro-object` Pro-对象 + `def.profinite` 投射有限空间 + `prop.filtered-finite-cocones` 滤过性的有限余锥判据 + `thm.tykhonov` Tychonoff 定理 + `prop.compact-fip` 紧性的有限交判据 + `thm.stone-profinite` Stone ⟺ 投射有限 + `thm.equivalence-criterion` 等价函子的判据 → `prop.profinite-sets-spaces` 投射有限集即投射有限空间

**有限阶段实现投影像。** 固定 $i$，要找箭头 $k\to i$，使 $E_k\to E_i$ 的像恰为 $\pi_i(E)$。每个这样的像都含 $\pi_i(E)$。

若某个 $E_j$ 为空，取 $j$ 和 $i$ 的共同锥 $k$，则 $E_k$ 有到空集的映射，故 $E_k$ 为空，$E$ 也为空，结论成立。

> 续见 proofs/imp.profinite-sets-spaces.4.md
