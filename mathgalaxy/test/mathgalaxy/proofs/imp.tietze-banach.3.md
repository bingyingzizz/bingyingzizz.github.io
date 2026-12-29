# 有限单位分解给出近似延拓，级数收敛到精确延拓
`imp.tietze-banach` · 推出 · strong 边 · 根 `../`

`prop.hausdorff-compact-closed` Hausdorff 空间的紧子集闭 + `thm.geometric-series` 几何级数 + `def.normal-space` 正规空间 + `def.compact` 紧 + `def.banach-space` Banach 空间 + `def.continuous-map` 连续映射 + `prop.normal-partition-unity` 正规性与单位分解 + `def.dependent-choice` 依赖选择原理 → `thm.tietze-banach` Tietze 延拓（Banach 值）

令 $G = \sum_{i \ge 1} \varphi_{i}\, g(k_{i})$。系数非负且和不超过 $1$，故 $\|G\| \le m$。在 $K$ 上 $\varphi_{0} = 0$，从而 $g - G = \sum_{i \ge 1}\varphi_{i}\,(g - g(k_{i}))$，每个非零项来自 $x \in W_{i}$ 的指标，故范数不超过 $\varepsilon$。

> 续见 proofs/imp.tietze-banach.4.md
