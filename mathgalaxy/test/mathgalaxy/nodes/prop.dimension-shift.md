# 维数转移　`prop.dimension-shift`
维数转移：扩展群与挠积都可以往低一次挪
layer 30 · 命题 · 消解与维数 · 同调代数
[在星图里打开](../#n=prop.dimension-shift)　·　[节点索引](../index.md)

设 $R$ 为含幺环，$0\to K\to P\to M\to0$ 为右 $R$-模短正合列，$P$ 投射。对整数 $n\ge1$、右模 $N$ 和左模 $A$ 有
$$\operatorname{Ext}^{n+1}_{R^{\mathrm{op}}}(M,N)\cong\operatorname{Ext}^n_{R^{\mathrm{op}}}(K,N),\qquad\operatorname{Tor}_{n+1}^R(M,A)\cong\operatorname{Tor}_n^R(K,A).$$
对 $k\ge0$ 迭代得 $\operatorname{Ext}^{n+k}_{R^{\mathrm{op}}}(M,N)\cong\operatorname{Ext}^n_{R^{\mathrm{op}}}(\Omega^k M,N)$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.dimension-shift.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./prop.dimension-shift.4.md)

refs: Rotman, An Introduction to Homological Algebra (2nd ed.), Ext 与 Tor 的部分 · 维数转移（dimension shift）；Weibel, An Introduction to Homological Algebra, §2.4, Exercise 2.4.3 (dimension shifting)

> 说明见 `notes/prop.dimension-shift.md`

引用：`prop.dimension-shift`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
