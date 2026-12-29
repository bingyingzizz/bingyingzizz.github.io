# 函子　`def.functor`
函子
layer 7 · 定义 · 函子与自然变换 · 范畴论
[在星图里打开](../#n=def.functor)　·　[节点索引](../index.md)

> 主题与特例见 [第 2 页](./def.functor.2.md)

从范畴 $\mathcal{C}$ 到范畴 $\mathcal{D}$ 的**函子** $F : \mathcal{C} \to \mathcal{D}$ 由两部分组成：

- 对象上的映射 $X \mapsto F(X)$；
- 态射上的映射 $f \mapsto F(f)$，把 $f : X \to Y$ 送到 $F(f) : F(X) \to F(Y)$。

要求它**保持单位**与**保持复合**：

$$F(1_X) = 1_{F(X)}, \qquad F(g \circ f) = F(g) \circ F(f)$$

（只要 $g \circ f$ 有定义）。以源范畴的反范畴为定义域的函子 $F : \mathcal{C}^{\mathrm{op}} \to \mathcal{D}$ 叫**反变函子**。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 7 页](./def.functor.7.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 8 页](./def.functor.8.md)

refs: Bernard Le Stum, An introduction to condensed mathematics (2025), Definition 1.2.1, pp. 14–15; Examples 1–4 and Exercise 1.9, p. 15

> 说明见 `notes/def.functor.md`

引用：`def.functor`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
