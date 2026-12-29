# 素数幂二项式系数的赋值　`lem.binomial-prime-power-valuation`
素数幂二项式系数的赋值
layer 22 · 引理 · 群作用与置换 · 抽象代数
[在星图里打开](../#n=lem.binomial-prime-power-valuation)　·　[节点索引](../index.md)

所属主题 · [有理数上的 p 进赋值](./def.p-adic-valuation.md)

设 $p$ 是素数，$n$ 为正整数，$r$ 是 $n$ 中 $p$ 的指数，整数 $k$ 满足 $0\le k\le r$。则 $\binom{n}{p^k}$ 中 $p$ 的指数恰为 $r-k$。

## 它能推出什么 / 谁在用它
- ⇒ [`prop.sylow-existence`](../nodes/prop.sylow-existence.md) Sylow 子群的存在性

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./lem.binomial-prime-power-valuation.2.md)

refs: J. S. Milne, Group Theory, v4.01, Remark 5.5, p. 79 (valuation of the number of subsets)

## 说明
条件 $k\le r$ 是必要的。

取 $n=3,p=2,k=1$，则 $r=0$，而 $\binom32=3$ 的赋值为零，并非 $r-k=-1$。

引用：`lem.binomial-prime-power-valuation`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
