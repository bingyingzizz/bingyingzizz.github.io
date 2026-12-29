# 收缩核的基本群单射　`prop.retract-pi1-injective`
收缩核的包含映射在基本群上诱导单射
layer 20 · 命题 · 基本群 · 拓扑学
[在星图里打开](../#n=prop.retract-pi1-injective)　·　[节点索引](../index.md)

所属主题 · [收缩核](./def.retraction.md)

设 $A$ 是拓扑空间 $X$ 的收缩核，$i:A\hookrightarrow X$ 是包含映射，$a\in A$。则
$$i_*:\pi_1(A,a)\longrightarrow\pi_1(X,a)$$
是单射。更精确地，对任一收缩映射 $r:X\to A$，诱导同态 $r_*:\pi_1(X,a)\to\pi_1(A,a)$ 满足
$$r_*\circ i_*=\mathrm{id}_{\pi_1(A,a)}.$$
所以 $i_*$ 是有左逆的群同态，也称可裂单同态，而 $r_*$ 是满射。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.retract-pi1-injective.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./prop.retract-pi1-injective.4.md)

refs: A. Hatcher, Algebraic Topology, §1.1, Proposition 1.17, p. 36（第一部分）

> 说明见 `notes/prop.retract-pi1-injective.md`

引用：`prop.retract-pi1-injective`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
