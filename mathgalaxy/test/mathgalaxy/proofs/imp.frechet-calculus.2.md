# 沿直线取极限，复合余项，再以实泛函检验增量
`imp.frechet-calculus` · 推出 · strong 边 · 根 `../`

`thm.frechet-derivative` Fréchet 导数 + `prop.operator-norm` 算子范数与最小有界常数 + `thm.hahn-banach` Hahn–Banach 定理 + `thm.mvt` Lagrange 中值定理 + `prop.operator-algebra` 算子乘法的范数不等式 + `def.gateaux-derivative` Gâteaux 导数 → `prop.frechet-calculus` Fréchet 导数的基本性质

令 $B=Dg(f(a))$，记其余项为 $s(k)$。由连续性，$h$ 足够小时复合有定义。由有界算子的复合估计，$BA$ 仍是有界线性算子。扣除线性项 $BAh$ 后的余项为 $Br(h)+s(k)$。第一项由 $B$ 有界是 $o(\|h\|)$，对任意 $\varepsilon>0$，当 $h$ 足够小时，有 $\|s(k)\|\le\varepsilon\|k\|\le\varepsilon(\|A\|+1)\|h\|$，其中 $k=0$ 时用 $s(0)=0$。这说明第二项也是 $o(\|h\|)$。

> 续见 proofs/imp.frechet-calculus.3.md
