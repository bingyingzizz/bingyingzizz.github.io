# Bézout 整环的二元判据　`prop.bezout-gcd`
Bézout 整环的二元判据
layer 12 · 命题 · 整环与分解 · 抽象代数
[在星图里打开](../#n=prop.bezout-gcd)　·　[节点索引](../index.md)

所属主题 · [Bézout 整环](./def.bezout-domain.md)

设 $R$ 是整环。对 $a,b\in R$，理想 $(a,b)$ 是主理想，当且仅当 $a,b$ 有一个最大公因子可写成 $ua+vb$，其中 $u,v\in R$。因此 $R$ 是 Bézout 整环，当且仅当每对元素都有这样的最大公因子。

若主理想 $(a)$ 与 $(b)$ 互素，则 $1$ 是 $a,b$ 的一个最大公因子。若 $(a,b)$ 是主理想，逆命题也成立。

## 它能推出什么 / 谁在用它
- ⇒ [`ex.gcd-without-bezout`](../nodes/ex.gcd-without-bezout.md) 有最大公因子却没有 Bézout 表示

- …另有出边，续页见 [第 4 页](./prop.bezout-gcd.4.md)

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.bezout-gcd.2.md)

refs: T. Judson, Abstract Algebra: Theory and Applications, §18.2, Principal Ideal Domains (two-generator ideal argument)

引用：`prop.bezout-gcd`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
