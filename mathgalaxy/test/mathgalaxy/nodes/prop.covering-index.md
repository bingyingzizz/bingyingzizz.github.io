# 覆叠的指数　`prop.covering-index`
纤维与 $\pi_{1}$ 的陪集一一对应（层数 = 指数）
layer 32 · 命题 · 基本群 · 拓扑学
[在星图里打开](../#n=prop.covering-index)　·　[节点索引](../index.md)

设 $p:(E,e_0)\to(B,b_0)$ 为覆叠映射。设 $E$ 道路连通。由 `prop.covering-pi1-injective` 可将诱导同态的像识别为 $\pi_1(E,e_0)$ 的同构副本。记 $G=\pi_1(B,b_0)$，$H=p_*\pi_1(E,e_0)$。则有右陪集的集合双射
$$p^{-1}(b_0)\longrightarrow H\backslash G,\qquad e\longmapsto H[p\circ\lambda],$$
其中 $\lambda$ 为从 $e_0$ 到 $e$ 的任一道路，乘法按先左后右的顺序拼接。因此层数等于指数 $[G:H]$，允许无限基数。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.covering-index.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 5 页](./prop.covering-index.5.md)

refs: A. Hatcher, Algebraic Topology, §1.3, Propositions 1.31–1.32, p. 61

> 说明见 `notes/prop.covering-index.md`

引用：`prop.covering-index`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
