# 模的幺部分分解　`lem.module-unital-decomposition`
含幺环的作用分解为幺部分与零部分
layer 20 · 引理 · 模、子模与商模 · 抽象代数
[在星图里打开](../#n=lem.module-unital-decomposition)　·　[节点索引](../index.md)

设 $R$ 是含幺环，$M$ 是阿贝尔群，带双加性且满足 $r(sm)=(rs)m$ 的作用 $R\times M\to M$（**不**要求 $1m=m$）。令
$$M_1=\{m\in M:1m=m\},\qquad M_0=\{m\in M:rm=0\ \text{for all }r\in R\}.$$
则 $M_1,M_0$ 是对作用封闭的子群，加法群（即整数模）有内直和分解 $M=M_1\oplus M_0$，且 $M_1$ 是含幺左 $R$-模。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./lem.module-unital-decomposition.2.md)

refs: The Stacks Project, §12.4, Karoubian categories, Lemma 12.4.2（阿贝尔群上幂等自同态的直和分解）

## 说明
「模」的定义通常要求 $1m=m$；这一条说明去掉它只是多出一个作用为零的直和项。

引用：`lem.module-unital-decomposition`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
