# 二面体群的类方程　`ex.dihedral-class-equation`
二面体群的类方程
layer 24 · 例 · 群作用与置换 · 抽象代数
[在星图里打开](../#n=ex.dihedral-class-equation)　·　[节点索引](../index.md)

设 $n\ge3$，$D_n=\langle r,s\rangle$ 是阶为 $2n$ 的二面体群，其中 $r$ 是转过 $2\pi/n$ 的旋转，$s$ 是一个反射。

1. $n$ 为奇数时，共轭类是 $\{1\}$、$\{r^k,r^{-k}\}$（$1\le k\le\frac{n-1}{2}$）和全部 $n$ 个反射，类方程为
$$2n=1+\underbrace{2+\cdots+2}_{(n-1)/2}+n .$$
2. $n$ 为偶数时，共轭类是 $\{1\}$、$\{r^{n/2}\}$、$\{r^k,r^{-k}\}$（$1\le k\le\frac n2-1$）和两个反射类 $\{r^{2j}s\}$、$\{r^{2j+1}s\}$（$0\le j<n/2$），类方程为
$$2n=1+1+\underbrace{2+\cdots+2}_{n/2-1}+\frac n2+\frac n2 .$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./ex.dihedral-class-equation.2.md)

refs: Dummit and Foote, Abstract Algebra, §4.3 · the class equation

## 说明
中心在奇数情形平凡，在偶数情形是二阶群。

引用：`ex.dihedral-class-equation`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
