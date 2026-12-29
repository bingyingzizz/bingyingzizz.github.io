# ψ 与 θ 的差是 o(x)　`lem.psi-theta-asymptotic`
$\psi(x)-\theta(x)=o(x)$
layer 28 · 引理 · 数论函数与素数分布 · 数论
[在星图里打开](../#n=lem.psi-theta-asymptotic)　·　[节点索引](../index.md)

所属主题 · [素数计数函数](./def.prime-counting.md)

$\psi(x)-\theta(x)=O(\sqrt{x}\log x)=o(x)$。因此 $\psi(x)\sim x\iff\theta(x)\sim x$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./lem.psi-theta-asymptotic.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./lem.psi-theta-asymptotic.3.md)

refs: Apostol, Introduction to Analytic Number Theory, Ch. 4；Z. Rudnick, Analytic Number Theory (Spring 2022), Lecture 1: The Elementary Theory of Primes, §3.1, p. 5（差值不超过常数倍 π(√x) log x；使用平凡计数即得本条估计）, https://www.math.tau.ac.il/~rudnick/courses/analytic%20number%20theory%202022/elementary_primes_in_AP.pdf

## 说明
关键是先由 `lem.primorial-bound` 得到 $\theta(y)=O(y)$，再对不同的幂次求和。

引用：`lem.psi-theta-asymptotic`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
