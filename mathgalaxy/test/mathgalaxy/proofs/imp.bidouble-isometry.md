# 延拓一维子空间上的定范泛函
`imp.bidouble-isometry` · 推出 · strong 边 · 根 `../`

`thm.hahn-banach` Hahn–Banach 定理 + `def.dual-banach` 连续对偶空间 + `prop.operator-norm` 算子范数与最小有界常数 → `prop.bidouble-isometry` 到二次对偶的自然映射保范

逐点验证可见 $J_X(x)$ 对 $\varphi$ 线性，$J_X$ 对 $x$ 线性。由算子范数的最小常数性质，$|\varphi(x)|\le\|\varphi\|\|x\|$ 得 $J_X(x)$ 有界且范数不超过 $\|x\|$。若 $x\ne0$，则 $\lambda x\mapsto\lambda\|x\|$ 在该直线上范数为一，由 Hahn–Banach 保范延拓得单位泛函 $\varphi$ 且 $\varphi(x)=\|x\|$，故上界达到。零向量的结论显然，保范即得单射。
