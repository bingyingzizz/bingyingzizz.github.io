# 极限即伴随　`prop.limit-adjoint`
极限 $\iff$ 常图函子有伴随
layer 14 · 命题 · 伴随与反射 · 范畴论
[在星图里打开](../#n=prop.limit-adjoint)　·　[节点索引](../index.md)

所属主题 · [极限/余极限](./def.limit.md)

固定小范畴 $I$，设底范畴局部小，且允许在较大宇宙中为各图选取已有的极限锥或余极限余锥。$\mathcal{C}$ 中所有以 $I$ 为索引的极限存在 $\iff$ 常图函子 $\Delta : \mathcal{C} \to \mathcal{C}^{I}$ 有**右伴随**，且该右伴随由

$$D \mapsto \varprojlim D$$

给出。对偶地，所有以 $I$ 为索引的余极限存在 $\iff$ $\Delta$ 有左伴随，由 $D \mapsto \varinjlim D$ 给出。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.limit-adjoint.2.md)

refs: Mac Lane, Categories for the Working Mathematician, V.5

## 说明
这里固定指标范畴。正向构造中，先为每个图选定一个极限锥或余极限余锥。

引用：`prop.limit-adjoint`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
