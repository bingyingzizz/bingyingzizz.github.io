# 右分式局部化保有限极限　`prop.localization-functor-exact`
右分式演算保留已有的有限极限
layer 14 · 命题 · 范畴与图 · 范畴论
[在星图里打开](../#n=prop.localization-functor-exact)　·　[节点索引](../index.md)

所属主题 · [范畴的局部化](./def.localization.md)

设小范畴 $\mathcal C$ 中的态射类 $W$ 容许右分式演算。则局部化函子 $Q:\mathcal C\to\mathcal C[W^{-1}]$ 保所有已存在的有限极限。若反范畴中也有相应的右分式演算，则它还保所有已存在的有限余极限。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.localization-functor-exact.2.md)

refs: Bernard Le Stum, An introduction to condensed mathematics (2025), Exercise 1.54, p. 31（原书只设右分式演算而称函子正合，此处的余极限部分另设反范畴条件）

## 说明
右分式的分母指向出发对象。有限个出射可以通分，这正适合处理以该对象为顶点的锥。反向的余锥需要另作论证。

引用：`prop.localization-functor-exact`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
