# 全忠实函子本质单射　`prop.fully-faithful-injective`
$F$ 全忠实 $\implies$ $F(X) \cong F(Y)$ 则 $X \cong Y$
layer 9 · 命题 · 函子与自然变换 · 范畴论
[在星图里打开](../#n=prop.fully-faithful-injective)　·　[节点索引](../index.md)

所属主题 · [忠实 / 满 / 全忠实](./def.ff-faithful.md)

若 $F : \mathcal{C} \to \mathcal{D}$ **全忠实**，则它**本质单射**，即对任意对象 $X,Y$，

$$F(X) \cong F(Y) \implies X \cong Y.$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.fully-faithful-injective.2.md)

refs: Bernard Le Stum, An introduction to condensed mathematics (2025), Exercise 1.17, p. 17（原书为习题）；Tom Leinster, Basic Category Theory (Cambridge University Press, 2014), Lemma 4.3.8(b)–(c), p. 103（证明留作 Exercise 4.3.15）

## 说明
逆命题不成立。例如取非平凡群 $G$，令范畴 $BG$ 只有一个对象，态射为 $G$ 的元素，复合为群乘法。从终范畴到 $BG$ 的函子把唯一对象送到唯一对象，因而本质单射。它的像只含单位元对应的态射，所以不满。

引用：`prop.fully-faithful-injective`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
