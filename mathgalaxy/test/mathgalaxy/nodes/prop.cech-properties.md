# Čech 函子的性质　`prop.cech-properties`
Čech 函子的三条性质
layer 17 · 命题 · 层与拓扑 · 范畴论
[在星图里打开](../#n=prop.cech-properties)　·　[节点索引](../index.md)

所属主题 · [Čech 函子](./def.cech-functor.md)

1. $\widehat{H}$ **左正合**（保有限极限）；
2. $T$ 是预层 $\implies$ $\widehat{H}(T)$ **分离**；$T$ 分离 $\implies$ $\widehat{H}(T)$ 是**层**；
3. $T$ 是分离的（层）$\iff$ $T \to \widehat{H}(T)$ 是单态射（同构）。

## 它能推出什么 / 谁在用它
- ⇒ [`thm.sheafification`](../nodes/thm.sheafification.md) 层化

- …另有出边，续页见 [第 4 页](./prop.cech-properties.4.md)

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.cech-properties.2.md)

refs: B. Le Stum, An introduction to condensed mathematics (10 March 2025), Proposition 3.2.7, pp. 65–66.

## 说明
把 `def.cech-functor` 作用两次，就能将任意预层送到层。这个构造的泛性质见 `thm.sheafification`。

引用：`prop.cech-properties`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
