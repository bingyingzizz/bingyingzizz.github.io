# 万有余极限　`def.universal-colimit`
万有余极限（基变换稳定）
layer 14 · 定义 · 层与拓扑 · 范畴论
[在星图里打开](../#n=def.universal-colimit)　·　[节点索引](../index.md)

设范畴有纤维积。余极限 $X=\varinjlim_i X_i$ 叫**万有的**，若对任意态射 $X\to Y$ 与 $Y'\to Y$，相应拉回图的余极限存在，且典范比较态射
$$\varinjlim_i(X_i\times_Y Y')\longrightarrow X\times_Y Y'$$
是同构。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.universal-colimit.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.universal-colimit.3.md)

refs: B. Le Stum, An introduction to condensed mathematics (10 March 2025), Definition 3.2.11, p. 68.

## 说明
万有性要求余极限经任意基变换仍是余极限。万有正则满态射见 `def.universal-regular-epi`，不交余积见 `def.disjoint-coproduct`，万有有效等价关系见 `def.universal-effective-equivalence`。层范畴的余极限万有，见 `prop.sheaf-colimits-universal`。

引用：`def.universal-colimit`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
