# 伴随算子的运算律　`prop.adjoint-laws`
伴随算子的运算律
layer 27 · 命题 · 内积空间与正交性 · 抽象代数
[在星图里打开](../#n=prop.adjoint-laws)　·　[节点索引](../index.md)

所属主题 · [伴随算子](./def.operator-adjoint.md)

设 $V,W,U$ 是同一标量域 $K$ 上的有限维内积空间，$K=\mathbb R$ 或 $\mathbb C$。对线性映射 $T,S:V\to W$ 及标量 $c\in K$，有
$$(T+S)^{\ast}=T^{\ast}+S^{\ast},\qquad (cT)^{\ast}=\bar c\,T^{\ast},\qquad(T^{\ast})^{\ast}=T.$$
若 $R:W\to U$ 线性，则复合的伴随反转次序，
$$(RT)^{\ast}=T^{\ast}R^{\ast}:U\to V.$$

## 它能推出什么 / 谁在用它
- ⇒ [`cor.spectral-normal`](../nodes/cor.spectral-normal.md) 谱定理（复正规）

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.adjoint-laws.2.md)

refs: S. Axler, Linear Algebra Done Right, 4th ed., §7A, 7.5(a)–(d), p. 230（内积证明，另给矩阵证法）

引用：`prop.adjoint-laws`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
