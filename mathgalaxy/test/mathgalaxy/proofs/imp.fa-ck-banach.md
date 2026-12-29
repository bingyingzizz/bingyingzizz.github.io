# 一致度量的完备性来自 $E$ 的完备性
`imp.fa-ck-banach` · 推出 · strong 边 · 根 `../`

`def.ck-space` C(K,E) + `def.complete` 完备 + `prop.ck-uniform-metric` 连续映射空间的一致度量 + `def.banach-space` Banach 空间 + `def.continuous-map` 连续映射 → `thm.ck-complete` C(K,E) 完备

空定义域上只有一个函数，结论成立。设 $K$ 非空，$(f_n)$ 是 $(C(K,E), \Delta)$ 中的 Cauchy 列。对每个 $x\in K$，有 $d(f_n(x),f_m(x))\le\Delta(f_n,f_m)$。因 $E$ 完备，可定义 $f(x)=\lim_n f_n(x)$。

给定 $\varepsilon>0$，取 $N$ 使 $m,n\ge N$ 时 $\Delta(f_n,f_m)<\varepsilon/2$。固定 $n\ge N$ 和 $x$，在 $d(f_n(x),f_m(x))<\varepsilon/2$ 中令 $m\to\infty$，得 $d(f_n(x),f(x))\le\varepsilon/2$。同一个 $N$ 对所有 $x$ 有效，因此距离函数 $x\mapsto d(f_n(x),f(x))$ 一致收敛到零。

> 续见 proofs/imp.fa-ck-banach.2.md
