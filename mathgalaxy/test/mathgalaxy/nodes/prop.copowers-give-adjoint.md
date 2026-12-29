# 有余幂则可表示函子有伴随　`prop.copowers-give-adjoint`
用余幂构造可表示函子的左伴随
layer 16 · 命题 · 伴随与反射 · 范畴论
[在星图里打开](../#n=prop.copowers-give-adjoint)　·　[节点索引](../index.md)

所属主题 · [表示函子](./def.representable.md)

设 $\mathcal C$ 局部小，固定 $X\in\mathcal C$。若对每个小集合 $I$，余幂 $X^{(I)}=\coprod_{i\in I}X$ 都存在并已选定，则 $I\mapsto X^{(I)}$ 是 $\operatorname{Hom}_{\mathcal C}(X,-)$ 的左伴随。

## 为什么成立（入边，证明在 proofs/）
- [`def.product`](../nodes/def.product.md) 积 / 余积 + [`def.adjoint`](../nodes/def.adjoint.md) 伴随函子：余积的分支对应一族态射　[proofs/imp.copowers-give-adjoint.md](../proofs/imp.copowers-give-adjoint.md)

refs: Bernard Le Stum, An introduction to condensed mathematics (2025), Exercise 1.62

- …另有入边，续页见 [第 2 页](./prop.copowers-give-adjoint.2.md)

## 说明
取单点集时得到 $X$ 本身。取空集时得到始对象。

引用：`prop.copowers-give-adjoint`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
