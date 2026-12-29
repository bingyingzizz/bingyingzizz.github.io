# Kan 延拓的两个例子　`ex.kan-extension`　·　续页（第 2 页）
[在星图里打开](../#n=ex.kan-extension)　·　第 1 页 [nodes/ex.kan-extension.md](./ex.kan-extension.md)

## 陈述（续）
**(1)** 图 $D : I \to \mathcal{C}$（$I$ 小）有余极限 $X$ $\iff$ 沿投影 $p : I \to \mathbf{1}$ 的左 Kan 延拓 $p_{!}D : \mathbf{1} \to \mathcal{C}$ 存在，且取值为

$$(p_{!}D)(\ast) = \varinjlim_{i \in I} D(i) = X$$

**(2)** 设 $F : \mathcal{C} \to \mathcal{D}$ 是小范畴间的函子。$F$ 有右伴随 $\iff$ 恒等函子 $1_{\mathcal{C}}$ 沿 $F$ 的左 Kan 延拓 $(F_!1_{\mathcal{C}},\alpha)$ 存在，并且 $F$ **保持**这个延拓（即 $(F\circ F_!1_{\mathcal{C}},F\alpha)$ 是 $F$ 沿 $F$ 的左 Kan 延拓）。此时 $F_!1_{\mathcal{C}}$ 就是右伴随，$\alpha:1_{\mathcal{C}}\implies F_!1_{\mathcal{C}}\circ F$ 就是单位。

> 续见 [nodes/ex.kan-extension.3.md](./ex.kan-extension.3.md)
