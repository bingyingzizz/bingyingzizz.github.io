# 有限单位分解给出近似延拓，级数收敛到精确延拓
`imp.tietze-banach` · 推出 · strong 边 · 根 `../`

`prop.hausdorff-compact-closed` Hausdorff 空间的紧子集闭 + `thm.geometric-series` 几何级数 + `def.normal-space` 正规空间 + `def.compact` 紧 + `def.banach-space` Banach 空间 + `def.continuous-map` 连续映射 + `prop.normal-partition-unity` 正规性与单位分解 + `def.dependent-choice` 依赖选择原理 → `thm.tietze-banach` Tietze 延拓（Banach 值）

定点附近的振幅小于 $\varepsilon/3$，再加两端的误差，可知 $G$ 连续；在 $K$ 上 $g - \sum_{k < N} G_{k} = g_{N} \to 0$，即 $G|_{K}=g$。若 $m>0$，再复合连续径向收缩 $v\mapsto\min(1,m/\|v\|)v$（$v=0$ 时定义为零），在闭球内不动，球外缩至球面，就保留 $g$ 且令延拓范数不超过 $m$。若 $m=0$ 已取零延拓。$\blacksquare$
