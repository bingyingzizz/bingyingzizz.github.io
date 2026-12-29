# Čech 函子　`def.cech-functor`
Čech 函子（Čech Functor）
layer 13 · 定义 · 层与拓扑 · 范畴论
[在星图里打开](../#n=def.cech-functor)　·　[节点索引](../index.md)

一般概念 · [函子](./def.functor.md)
相关性质与结果 · [Čech 函子的性质](./prop.cech-properties.md)

小景 $\mathcal{C}$ 上的 **Čech 函子** $\widehat{H}$ 定义在预层上：

$$\widehat{H}(T)(X) \;:=\; \varinjlim_{R \in J(X)} \operatorname{Hom}(R, T)$$

（因为 $J(X)$ 是允许非真的滤子，这是一个**滤过余极限**。）由 $h_{X} \in J(X)$ 与 $\operatorname{Hom}(h_{X}, T) \cong T(X)$，得到自然映射 $T \to \widehat{H}(T)$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.cech-functor.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.cech-functor.3.md)

refs: B. Le Stum, An introduction to condensed mathematics (10 March 2025), §3.2, construction preceding Lemma 3.2.6, p. 64.

> 说明见 `notes/def.cech-functor.md`

引用：`def.cech-functor`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
