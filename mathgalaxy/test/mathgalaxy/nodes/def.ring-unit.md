# 环的可逆元　`def.ring-unit`
环的可逆元
layer 8 · 定义 · 整环与分解 · 抽象代数
[在星图里打开](../#n=def.ring-unit)　·　[节点索引](../index.md)

设 $R$ 是含幺环（不要求交换）。若 $u\in R$ 存在 $v\in R$ 使 $uv=vu=1$，就称 $u$ 为可逆元（也称单位），记 $v=u^{-1}$。全体可逆元记为 $R^\times$。

## 为什么成立（入边，证明在 proofs/）
- [`def.ring`](../nodes/def.ring.md) 环：用到了定义 环　[proofs/dep.r104-ring-for-ring-unit.md](../proofs/dep.r104-ring-for-ring-unit.md)

## 它能推出什么 / 谁在用它
- 被 [`thm.finite-multiplicative-subgroup-cyclic`](../nodes/thm.finite-multiplicative-subgroup-cyclic.md) 域的乘法群的有限子群是循环群 用

refs: University of Toronto, Rings and Modules (Selick lecture notes), §2.1, p. 57 (PDF p. 3), definition of unit

- …另有出边，续页见 [第 2 页](./def.ring-unit.2.md)

## 说明
不可把任意可逆元与乘法单位元 $1$ 混同；非交换环中定义要求双侧逆。

引用：`def.ring-unit`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
