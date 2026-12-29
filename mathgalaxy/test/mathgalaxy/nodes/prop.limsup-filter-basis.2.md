# 上下极限可沿滤子基计算　`prop.limsup-filter-basis`　·　续页（第 2 页）
[在星图里打开](../#n=prop.limsup-filter-basis)　·　第 1 页 [nodes/prop.limsup-filter-basis.md](./prop.limsup-filter-basis.md)

## 陈述（续）
设 $\mathcal F$ 为集合 $X$ 上的滤子（不含空集），$f:X\to\overline{\mathbb R}$，并设 $\mathcal B\subseteq\mathcal F$ 是滤子基，即每个 $A\in\mathcal F$ 都包含某个 $B\in\mathcal B$。则上、下极限可经滤子基计算：

$$\limsup_{x\to\mathcal F}f(x)=\inf_{B\in\mathcal B}\sup_{x\in B}f(x),\qquad
\liminf_{x\to\mathcal F}f(x)=\sup_{B\in\mathcal B}\inf_{x\in B}f(x).$$

特别地，对非空有向指标集 $D$ 上的扩充实值网 $u:D\to\overline{\mathbb R}$，

$$\limsup_\lambda u_\lambda=\inf_{\lambda\in D}\sup_{\mu\ge\lambda}u_\mu,\qquad
\liminf_\lambda u_\lambda=\sup_{\lambda\in D}\inf_{\mu\ge\lambda}u_\mu.$$

> 续见 [nodes/prop.limsup-filter-basis.3.md](./prop.limsup-filter-basis.3.md)
