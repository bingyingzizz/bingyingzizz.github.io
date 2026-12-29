# 分部求和给出 $\zeta(s)=s/(s-1)-s\int\{x\}x^{-s-1}dx$
`imp.pnt-zeta-cont` · 推出 · strong 边 · 根 `../`

`prop.zeta-series-holomorphic` ζ 级数的收敛、全纯性与逐项求导 + `thm.dct` 控制收敛定理 + `def.analytic-continuation` 解析延拓 → `prop.zeta-continuation` ζ 的亚纯延拓（到 Re s>0）

对 $\operatorname{Re}s>1$ 与正整数 $N$，将 $n^{-s}=N^{-s}+s\int_n^N x^{-s-1}\,dx$ 对 $1\le n\le N$ 相加。对每个 $x$，满足 $n\le x$ 的正整数有 $\lfloor x\rfloor$ 个，故得

$$\sum_{n\le N}n^{-s}=N^{1-s}+s\int_{1}^{N}\lfloor x\rfloor\,x^{-s-1}\,\mathrm{d}x.$$

令 $N\to\infty$；因 $\operatorname{Re}s>1$，$N^{1-s}\to0$。再写 $\lfloor x\rfloor=x-\{x\}$：

$$\zeta(s)=s\int_{1}^{\infty}x\cdot x^{-s-1}\,\mathrm{d}x-s\int_{1}^{\infty}\{x\}x^{-s-1}\,\mathrm{d}x=\frac{s}{s-1}-s\int_{1}^{\infty}\{x\}x^{-s-1}\,\mathrm{d}x.$$

> 续见 proofs/imp.pnt-zeta-cont.2.md
