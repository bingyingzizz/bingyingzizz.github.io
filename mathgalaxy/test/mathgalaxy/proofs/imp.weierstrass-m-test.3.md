# 用数项级数的尾和一致控制函数项级数
`imp.weierstrass-m-test` · 推出 · strong 边 · 根 `../`

`thm.cauchy-criterion-series` 级数的 Cauchy 准则 + `prop.uniform-cauchy-criterion` 实值函数列的一致 Cauchy 准则 + `prop.complex-triangle` 模长的三角不等式 + `def.complex` 复数 ℂ + `def.absolute-uniform-convergence` 绝对一致收敛 + `thm.comparison-test` 比较判别法 + `thm.triangle` 三角不等式 → `prop.weierstrass-m-test` Weierstrass 判别法

固定 $x$ 后，由比较判别法得绝对收敛。进一步，把 $f_n$ 换成 $|f_n|$，同一尾和估计仍成立，所以模的级数一致收敛。

> 证明的要害是「右端与 $x$ 无关」这一步：把 $x$ 从估计里彻底消掉，就得到了一致性。
