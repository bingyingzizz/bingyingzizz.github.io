# 分部求和给出 $\zeta(s)=s/(s-1)-s\int\{x\}x^{-s-1}dx$
`imp.pnt-zeta-cont` · 推出 · strong 边 · 根 `../`

`prop.zeta-series-holomorphic` ζ 级数的收敛、全纯性与逐项求导 + `thm.dct` 控制收敛定理 + `def.analytic-continuation` 解析延拓 + `lem.abel-summation-integral` Abel 分部求和的积分形式 → `prop.zeta-continuation` ζ 的亚纯延拓（到 Re s>0）

对 $\operatorname{Re}s>1$ 与正整数 $N$，应用 `lem.abel-summation-integral` 于 $[1,N]$ 中的整数点 $n$、单位权重及 $f(x)=x^{-s}$。此时 $A(x)=\lfloor x\rfloor$ 且 $f'(x)=-s x^{-s-1}$，故得
$$\sum_{n\le N}n^{-s}=N^{1-s}+s\int_{1}^{N}\lfloor x\rfloor\,x^{-s-1}\,\mathrm{d}x.$$

令 $N\to\infty$；因 $\operatorname{Re}s>1$，$N^{1-s}\to0$。再写 $\lfloor x\rfloor=x-\{x\}$：

> 续见 proofs/imp.pnt-zeta-cont.2.md
