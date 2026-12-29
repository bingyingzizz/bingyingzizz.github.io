# 紧群的开子群判据　`prop.compact-group-open-subgroup`
紧群的开子群判据
layer 20 · 命题 · Stone 与 Stonean · 拓扑学
[在星图里打开](../#n=prop.compact-group-open-subgroup)　·　[节点索引](../index.md)

设 $G$ 是紧拓扑群，$H$ 是子群。则 $H$ 开当且仅当 $H$ 闭且指数 $[G:H]$ 有限。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.compact-group-open-subgroup.2.md)

refs: Gareth Wilkes, Part III Profinite Groups, Lent 2020, Proposition 1.2.26, pp. 15–16

## 说明
开子群总是闭的，见 `prop.open-subgroup-closed`；这一半不需要紧性。紧性用来保证指数有限，例如离散群 $\mathbb Z$ 的平凡子群开而指数无限。

开子群也可由同态检测，见 `prop.discrete-hom-open-kernel`。

引用：`prop.compact-group-open-subgroup`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
