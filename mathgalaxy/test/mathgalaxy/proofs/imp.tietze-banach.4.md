# 有限单位分解给出近似延拓，级数收敛到精确延拓
`imp.tietze-banach` · 推出 · strong 边 · 根 `../`

`prop.hausdorff-compact-closed` Hausdorff 空间的紧子集闭 + `thm.geometric-series` 几何级数 + `def.normal-space` 正规空间 + `def.compact` 紧 + `def.banach-space` Banach 空间 + `def.continuous-map` 连续映射 + `prop.normal-partition-unity` 正规性与单位分解 + `def.dependent-choice` 依赖选择原理 → `thm.tietze-banach` Tietze 延拓（Banach 值）

**逐次逼近。** 令 $g_{0} = g$。对 $g_{k}$（$\sup_{K}\|g_{k}\| \le 2^{-k} m$）取近似延拓 $G_{k}$，使 $\|G_{k}\| \le 2^{-k} m$ 且 $\|g_{k} - G_{k}|_{K}\| \le 2^{-k-1} m$，由 `def.dependent-choice` 递归选择这些近似延拓，再令 $g_{k+1} = g_{k} - G_{k}|_{K}$。（$m = 0$ 时无事可证。）级数 $G = \sum_{k} G_{k}$ 的任一有限尾和 $\sum_{k=N}^L G_k$ 的范数处处不超过 $2^{1-N}m$。由 $V$ 完备，部分和逐点收敛，且此尾界给出一致收敛。给定 $\varepsilon>0$，取误差小于 $\varepsilon/3$ 的部分和，利用它在给

> 续见 proofs/imp.tietze-banach.5.md
