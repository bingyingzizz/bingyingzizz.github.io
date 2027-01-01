# 覆叠诱导基本群单射　`prop.covering-pi1-injective`
覆叠映射在基本群上诱导单射
layer 31 · 命题 · 基本群 · 拓扑学
[在星图里打开](../#n=prop.covering-pi1-injective)　·　[节点索引](../index.md)

设 $p:(E,e_0)\to(B,b_0)$ 为覆叠映射，则诱导同态 $p_*:\pi_1(E,e_0)\to\pi_1(B,b_0)$ 为单射。不要求总空间或底空间道路连通。

## 它能推出什么 / 谁在用它
- ⇒ [`prop.covering-index`](../nodes/prop.covering-index.md) 覆叠的指数

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.covering-pi1-injective.2.md)

refs: A. Hatcher, Algebraic Topology, §1.3, Propositions 1.31–1.32, p. 61

## 说明
仅使用指定基点处的提升唯一性，不需遍历全空间各道路分支。总空间道路连通时纤维基数与子群指数的关系见 `prop.covering-index`。

引用：`prop.covering-pi1-injective`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
