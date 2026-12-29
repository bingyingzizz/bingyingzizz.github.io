# 用 Fatou 引理估计差商，再让右端点增大
`imp.monotone-integral-derivative` · 推出 · strong 边 · 根 `../`

`def.integral-nonneg` 非负函数的积分 + `lem.fatou` Fatou 引理 + `thm.mct` 单调收敛定理 + `thm.monotone-differentiable` 单调函数几乎处处可导 → `prop.monotone-integral-derivative` 递增函数的导数积分不等式

取 $a < b' < b$。对 $n$ 大使 $b'+\frac1n \le b$，换元得
$$\int_a^{b'} f_n = n\int_{b'}^{b'+1/n} F - n\int_a^{a+1/n} F \le F(b) - F(a),$$
因为 $F$ 递增：在 $[b', b'+1/n]$ 上 $F \le F(b)$，在 $[a,a+1/n]$ 上 $F \ge F(a)$。由 Fatou 引理
$$\int_a^{b'} F' \le \liminf_n \int_a^{b'} f_n \le F(b) - F(a).$$
最后令 $b' \uparrow b$，由单调收敛定理（`thm.mct`，$F'\ge0$）得 $\int_a^b F' \le F(b)-F(a)$。$\blacksquare$
