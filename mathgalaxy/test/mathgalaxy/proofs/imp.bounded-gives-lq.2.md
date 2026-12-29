# 用共轭相位构造测试函数，分别估计有限指数与无穷指数
`imp.bounded-gives-lq` · 推出 · strong 边 · 根 `../`

`thm.holder` Hölder 不等式 + `thm.dct` 控制收敛定理 + `thm.mct` 单调收敛定理 + `prop.semifinite-part` 半有限部分的基本性质 + `thm.simple-approximation` 简单函数逼近 + `prop.essential-bound` 本性上确界本身也是几乎处处上界 + `prop.set-distributive-laws` 并与交的分配律 → `prop.bounded-functional-gives-lq` 积分泛函的有界性判据

设 $f$ 有界可测，$E := \{f\ne0\}$、$\mu(E)<\infty$。由 `thm.simple-approximation` 取简单函数列 $\varphi_n\to f$ 逐点、$|\varphi_n|\le|f|$（于是 $\varphi_n\in\Sigma$，支集含于 $E$，$\|\varphi_n\|_p\le\|f\|_p$）。因 $\chi_E\in\Sigma$，$\chi_E g\in L^{1}$，而几乎处处有 $|\varphi_n g|\le\|f\|_\infty\chi_E|g|$，对非零范数的简单函数先归一化再用上确界定义，零范数时乘积几乎处处为零。由控制收敛定理，

> 续见 proofs/imp.bounded-gives-lq.3.md
