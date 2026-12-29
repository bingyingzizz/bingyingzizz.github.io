# 有限单位分解给出近似延拓，级数收敛到精确延拓
`imp.tietze-banach` · 推出 · strong 边 · 根 `../`

`prop.hausdorff-compact-closed` Hausdorff 空间的紧子集闭 + `thm.geometric-series` 几何级数 + `def.normal-space` 正规空间 + `def.compact` 紧 + `def.banach-space` Banach 空间 + `def.continuous-map` 连续映射 + `prop.normal-partition-unity` 正规性与单位分解 + `def.dependent-choice` 依赖选择原理 → `thm.tietze-banach` Tietze 延拓（Banach 值）

设 $g : K \to V$ 连续。$K = \emptyset$ 时取 $G = 0$，下设 $K \ne \emptyset$。令 $\|g\| := \sup_{K}\|g\| = m$（$K$ 紧，上确界有限）。正规空间含 $T_{1}$，因而是 Hausdorff 的（两个点是不交闭集，可被开集分开），所以由 `prop.hausdorff-compact-closed`，紧集 $K$ 是闭的。

**近似延拓。** 对任给 $\varepsilon > 0$，存在连续 $G : X \to V$ 使 $\|G\| \le m$ 且 $\sup_{K}\|g - G\| \le \varepsilon$。

> 续见 proofs/imp.tietze-banach.2.md
