# ψ 与 θ 的分组恒等式　`lem.psi-theta-sum`
$\psi(x)=\sum_{k\ge1}\theta(x^{1/k})$
layer 27 · 引理 · 数论函数与素数分布 · 数论
[在星图里打开](../#n=lem.psi-theta-sum)　·　[节点索引](../index.md)

所属主题 · [素数计数函数](./def.prime-counting.md)

对 $x\ge1$，$\psi(x)=\sum_{k\ge1}\theta\bigl(x^{1/k}\bigr)$。和式有限：$p^{k}\le x$ 迫使 $k\le\log_{2}x$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./lem.psi-theta-sum.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./lem.psi-theta-sum.3.md)

refs: Apostol, Introduction to Analytic Number Theory, Ch. 4；Z. Rudnick, Analytic Number Theory (Spring 2022), Lecture 1: The Elementary Theory of Primes, §3.1, p. 5（两个 Chebyshev 函数的定义，有限求和换序见本条证明）, https://www.math.tau.ac.il/~rudnick/courses/analytic%20number%20theory%202022/elementary_primes_in_AP.pdf

## 说明
$k=1$ 的一项就是 $\theta(x)$。因此 $\psi$ 与 $\theta$ 之差只来自素数的二次及更高次幂，其大小见 `lem.psi-theta-asymptotic`。

引用：`lem.psi-theta-sum`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
