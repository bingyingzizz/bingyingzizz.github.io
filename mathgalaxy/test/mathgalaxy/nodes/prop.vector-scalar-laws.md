# 零标量、零向量与非零数乘　`prop.vector-scalar-laws`
零标量、零向量与非零数乘
layer 18 · 命题 · 向量空间与基 · 抽象代数
[在星图里打开](../#n=prop.vector-scalar-laws)　·　[节点索引](../index.md)

所属主题 · [向量空间](./def.vector-space.md)

设 $V$ 是域 $K$ 上的向量空间。对 $a\in K$ 和 $v\in V$，
$$0_Kv=0_V,\qquad a0_V=0_V,\qquad (-a)v=-(av)=a(-v).$$
当 $a\ne0$ 时，数乘 $v\mapsto av$ 是双射，其逆为 $w\mapsto a^{-1}w$。特别地，$av=0_V$ 当且仅当 $a=0_K$ 或 $v=0_V$。

## 它能推出什么 / 谁在用它
- ⇒ [`prop.basis-unique-expansion`](../nodes/prop.basis-unique-expansion.md) 基的唯一表示判据

- …另有出边，续页见 [第 3 页](./prop.vector-scalar-laws.3.md)

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.vector-scalar-laws.2.md)

refs: S. Axler, Linear Algebra Done Right, 4th ed., §1B（零标量、零向量及负号的计算，证明适用于任意域）

引用：`prop.vector-scalar-laws`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
