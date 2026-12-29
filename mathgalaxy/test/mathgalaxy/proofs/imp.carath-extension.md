# 集合环上预测度的还原与可切性
`imp.carath-extension` · 推出 · strong 边 · 根 `../`

`thm.caratheodory` Carathéodory 定理 + `prop.outer-measure-induced` 可数覆盖诱导的外测度 + `def.premeasure` 预测度 + `prop.generated-classes-minimal` 生成的集合族的最小性 → `prop.caratheodory-extension` Carathéodory 扩张定理

用可数覆盖构造得到外测度。对 $A\in\mathfrak A$，自身覆盖给出 $\mu^*(A)\le\mu_0(A)$。反之，对任意覆盖 $(E_j)$，集合 $F_j=(A\cap E_j)\setminus\bigcup_{k<j}E_k$ 属于环，且不交并为 $A$。预测度对不交的两项可补空集列得到有限可加性，故由 $E_j=F_j\sqcup(E_j\setminus F_j)$ 得单调性。再由预测度的可数可加性，$\mu_0(A)=\sum_j\mu_0(F_j)\le\sum_j\mu_0(E_j)$，取下确界得等号。

对任意 $T\subseteq X$，若 $\mu^*(T)=\infty$，所需下界自动成立。否则对每个环中覆盖 $(E_j)$ 分割各项，得

$$\mu^*(T\cap A)+\mu^*(T\setminus A)\le\sum_j(\mu_0(E_j\cap A)+\mu_0(E_j\setminus A))=\sum_j\mu_0(E_j).$$

> 续见 proofs/imp.carath-extension.2.md
