# 比较嵌套的去心球的约化同调
`imp.invariance-of-dimension` · 推出 · strong 边 · 根 `../`

`thm.sphere-homology` 球面的同调 + `thm.homotopy-invariance` 同伦不变性 + `prop.singular-chain-functor` 奇异链与同调的函子性 → `prop.invariance-of-dimension` 维数不变性

设 $h:U\to V$ 是同胚。

**零维情形。** 若 $n=0$，则 $U$ 是一个点，$V$ 也是一个点。$m\ge1$ 时，$\mathbb R^m$ 的非空开集含无穷多个点，所以 $m=0$。若 $m=0$，对 $h^{-1}$ 用同样的论证。以下设 $n,m\ge1$。

**嵌套的球。** 取 $p\in U$，令 $q=h(p)$。依次取以 $p$ 为心的 $n$ 维开球 $D_2,D_1$ 和以 $q$ 为心的 $m$ 维开球 $D'_2,D'_1$，使
$$D'_1\subseteq h(D_1)\subseteq D'_2\subseteq h(D_2),\qquad D_2\subseteq U.$$
这可以做到。先取 $D_2\subseteq U$，再取 $D'_2\subseteq h(D_2)$，然后取 $D_1\subseteq h^{-1}(D'_2)$，最后取 $D'_1\subseteq h(D_1)$。各步都用到 $h$ 与 $h^{-1}$ 把开集送到开集。

> 续见 proofs/imp.invariance-of-dimension.2.md
