# 四个标准反例　`prop.convergence-counterexamples`　·　续页（第 2 页）
[在星图里打开](../#n=prop.convergence-counterexamples)　·　第 1 页 [nodes/prop.convergence-counterexamples.md](./prop.convergence-counterexamples.md)

## 陈述（续）
在实线上取 Lebesgue 测度。以下收敛均指向零。

**(i)** $f_n=n^{-1}\mathbf1_{(0,n)}$ 一致收敛，却不在 $L^1$ 中收敛。

**(ii)** $f_n=\mathbf1_{(n,n+1)}$ 逐点收敛，却不近一致收敛，因而也不一致收敛。它不依测度收敛，也不在 $L^1$ 中收敛。

**(iii)** $f_n=n\mathbf1_{[0,1/n]}$ 几乎处处且依测度收敛，却不在 $L^1$ 中收敛。不存在可积函数 $g$，使每个 $n$ 都有 $f_n\le g$ 几乎处处成立。

**(iv)** 对 $n=2^k+j$，其中 $k\ge0$、$0\le j<2^k$，令 $f_n=\mathbf1_{[j/2^k,(j+1)/2^k]}$。则 $f_n$ 既在 $L^1$ 中收敛，也依测度收敛，但在 $[0,1]$ 的每一点都不收敛。

> 续见 [nodes/prop.convergence-counterexamples.3.md](./prop.convergence-counterexamples.3.md)
