# 重根的最大公因式判据
`imp.mg4h1-multiple-root-gcd` · 推出 · strong 边 · 根 `../`

`thm.division-algorithm` 带余除法 → `thm.multiple-root-gcd` 重根的最大公因式判据

在分裂域 $L$ 中，写 $f=(X-a)^m g$ 且 $g(a)\ne0$。若 $m\ge2$ 则 $f^{\prime}(a)=0$；若 $m=1$ 则 $f^{\prime}(a)=g(a)\ne0$。故重根等价于 $f,f^{\prime}$ 在 $L$ 中有共同根。若 $F[X]$ 中 gcd 为1，则 Bézout 恒等式在 $L$ 中仍成立，不能有共同根。反之 gcd 非常数且整除 $f$，故在 $L$ 中有根，且也是 $f^{\prime}$ 的根。非零常数的 gcd 为1。 所用 Bézout 恒等式可直接由带余除法得到：理想 $(f,f^{\prime})$ 非零，取其中次数最小的非零首一多项式 $d$，任一理想元素除以 $d$ 的余式仍在理想中，只能为零，故该理想为 $(d)$。于是 $d$ 是首一 gcd，且 $d=uf+vf^{\prime}$。
