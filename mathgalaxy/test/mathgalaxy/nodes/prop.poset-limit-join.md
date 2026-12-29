# 偏序集中的极限是确界　`prop.poset-limit-join`
偏序集中的极限是下确界，余极限是上确界
layer 16 · 命题 · 图与极限 · 范畴论+序理论
[在星图里打开](../#n=prop.poset-limit-join)　·　[节点索引](../index.md)

所属主题 · [极限/余极限](./def.limit.md)

把偏序集 $(P, \preceq)$ 看作范畴，对象是元素，当且仅当 $x \preceq y$ 时有唯一的态射 $x\to y$。对任意图 $D : I \to P$，极限存在当且仅当 $\{D(i):i\in I\}$ 有**下确界**，余极限存在当且仅当它有**上确界**。此时

$$\varprojlim D = \inf_{i\in I} D(i), \qquad \varinjlim D = \sup_{i\in I} D(i).$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.poset-limit-join.2.md)

refs: Le Stum, Exercise 1.30

> 说明见 `notes/prop.poset-limit-join.md`

引用：`prop.poset-limit-join`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
