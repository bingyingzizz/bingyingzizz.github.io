# 先以收敛幂级数选定对数，再逐项求导
`imp.zeta-log-derivative` · 推出 · strong 边 · 根 `../`

`thm.euler-product` Euler 乘积 + `prop.zeta-series-holomorphic` ζ 级数的收敛、全纯性与逐项求导 + `def.von-mangoldt` von Mangoldt 函数 + `thm.fundamental-arithmetic` 算术基本定理 + `prop.weierstrass-m-test` Weierstrass 判别法 + `thm.weierstrass-convergence` Weierstrass 收敛性定理 + `thm.geometric-series` 几何级数 + `thm.holomorphic-derivative-convergence` 全纯函数列的导数收敛 → `prop.zeta-log-derivative` ζ 的对数分支与 von Mangoldt 级数

**求导。** 由 $e^H=\zeta$ 得 $H'=\zeta'/\zeta$。逐项求导给出
$$-\frac{\zeta'(s)}{\zeta(s)}=-H'(s)=\sum_p\sum_{k\ge1}(\log p)p^{-ks}=\sum_{n\ge2}\frac{\Lambda(n)}{n^s},$$
最后一步仍按 $n=p^k$ 整理。
