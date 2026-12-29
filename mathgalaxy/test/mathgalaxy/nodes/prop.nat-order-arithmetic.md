# 自然数的序与运算　`prop.nat-order-arithmetic`
自然数的大小关系与加法、乘法相容
layer 13 · 命题 · 数系的构造 · 集合论
[在星图里打开](../#n=prop.nat-order-arithmetic)　·　[节点索引](../index.md)

所属主题 · [自然数的加法与乘法](./def.nat-arith.md)

设 $m,n,k\in\mathbb N$，按 `def.omega` 取序，按 `def.nat-arith` 取运算。

1. $m\le n$ 当且仅当存在 $p\in\mathbb N$ 使 $m+p=n$。这样的 $p$ 唯一，并且 $m<n$ 当且仅当 $p\ne0$。
2. $m<n$ 当且仅当 $m+k<n+k$。
3. 若 $mn=0$，则 $m=0$ 或 $n=0$。
4. 若 $k\ne0$，则 $m<n$ 当且仅当 $mk<nk$。特别地，由 $mk=nk$ 可得 $m=n$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.nat-order-arithmetic.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./prop.nat-order-arithmetic.3.md)

refs: H. B. Enderton, Elements of Set Theory (1977), Ch. 4, Theorem 4N and Corollary 4P, pp. 85–86（加法、乘法保序和消去；差的存在唯一性与无零因子为自证）

> 说明见 `notes/prop.nat-order-arithmetic.md`

引用：`prop.nat-order-arithmetic`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
