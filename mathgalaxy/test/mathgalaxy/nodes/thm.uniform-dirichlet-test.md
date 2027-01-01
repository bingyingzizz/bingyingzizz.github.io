# 一致收敛的 Dirichlet 判别法　`thm.uniform-dirichlet-test`
函数项级数乘积项的 Dirichlet 判别法
layer 30 · 定理 · 函数列、幂级数与初等函数 · 数学分析
[在星图里打开](../#n=thm.uniform-dirichlet-test)　·　[节点索引](../index.md)

设 $X$ 为集合，实值函数列 $u_n,v_n:X\to\mathbb R$（$n\ge1$）。对每个固定的 $x\in X$，数列 $(v_n(x))_n$ 单调，单调方向可以依赖于 $x$。 若部分和的绝对值一致有界，即存在 $M\ge0$ 使 $\bigl|\sum_{k=1}^{n}u_k(x)\bigr|\le M$ 对一切 $n$ 与 $x$ 成立，且 $v_n\to0$ 在 $X$ 上一致，则 $\sum u_nv_n$ 在 $X$ 上一致收敛。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.uniform-dirichlet-test.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 5 页](./thm.uniform-dirichlet-test.5.md)

refs: V. A. Zorich, Mathematical Analysis II, §16.2, Proposition 3, p. 377（两组充分条件，原书允许第一因子为复值函数。这里对尾和直接作分部求和估计）

> 说明见 `notes/thm.uniform-dirichlet-test.md`

引用：`thm.uniform-dirichlet-test`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
