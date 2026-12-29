# 直接计算共轭作用
`imp.dihedral-class-equation` · 推出 · strong 边 · 根 `../`

`prop.dihedral-normal-form` 二面体群的正规形 + `thm.class-equation` 类方程 → `ex.dihedral-class-equation` 二面体群的类方程

由 `thm.class-equation`，单点类合起来是中心，其余各类的大小与中心的阶相加即得所列类方程。$\blacksquare$

> 设 $n\ge3$，$D_n=\langle r,s\rangle$ 是阶为 $2n$ 的二面体群，其中 $r$ 是转过 $2\pi/n$ 的旋转，$s$ 是一个反射。

1. $n$ 为奇数时，共轭类是 $\{1\}$、$\{r^k,r^{-k}\}$（$1\le k\le\frac{n-1}{2}$）和全部 $n$ 个反射，类方程为
$$2n=1+\underbrace{2+\cdots+2}_{(n-1)/2}+n .$$
2. $n$ 为偶数时，共轭类是 $\{1\}$、$\{r^{n/2}\}$、$\{r^k,r^{-k}\}$（$1\le k\le\frac n2-1$）和两个反射类 $\{r^{2j}s\}$、$\{r^{2j+1}s\}$（$0\le j<n/2$），类方程为
$$2n=1+1+\underbrace{2+\cdots+2}_{n/2-1}+\frac n2+\frac n2 .$$
