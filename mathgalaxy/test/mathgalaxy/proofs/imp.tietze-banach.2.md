# 有限单位分解给出近似延拓，级数收敛到精确延拓
`imp.tietze-banach` · 推出 · strong 边 · 根 `../`

`prop.hausdorff-compact-closed` Hausdorff 空间的紧子集闭 + `thm.geometric-series` 几何级数 + `def.normal-space` 正规空间 + `def.compact` 紧 + `def.banach-space` Banach 空间 + `def.continuous-map` 连续映射 + `prop.normal-partition-unity` 正规性与单位分解 + `def.dependent-choice` 依赖选择原理 → `thm.tietze-banach` Tietze 延拓（Banach 值）

由 $K$ 紧，取 $K$ 的有限开覆盖 $W_{1}, \ldots, W_{r}$ 与点 $k_{i} \in W_{i}$，使在 $W_{i}$ 上 $\|g - g(k_{i})\| < \varepsilon$。取 $X$ 的开集 $O_{i}$ 使 $O_{i} \cap K = W_{i}$，并令 $O_{0} = X \setminus K$。有限开覆盖 $\{O_i\}_{0\le i\le r}$ 局部有限，由 `prop.normal-partition-unity` 在正规空间上取得从属单位分解 $\varphi_i$。

> 续见 proofs/imp.tietze-banach.3.md
