# 截断后用简单函数逼近
`imp.dense-simple-compact-support` · 推出 · strong 边 · 根 `../`

`thm.simple-approximation` 简单函数逼近 + `thm.dct` 控制收敛定理 + `def.lp-norm` L^p 空间与（拟）范数 + `prop.nonnegative-integral-order` 非负积分的单调性与零集不变性 → `prop.dense-simple-compact-support` 有限测度支撑的简单函数稠密

因此 $|f-g_n|^p\to0$ 逐点成立，且
$$|f-g_n|^p\le (|f|+|g_n|)^p\le 2^p|f|^p.$$
右端可积且与指标无关。支配收敛定理给出 $\|f-g_n\|_p^p=\int|f-g_n|^p\,\mathrm d\mu\to0$，取 $p$ 次方根即得结论。
