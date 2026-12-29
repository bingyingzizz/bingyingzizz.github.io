# 由自然性构造唯一的锥映射
`imp.lim-functor` · 推出 · strong 边 · 根 `../`

`def.limit` 极限/余极限 + `def.natural-transformation` 自然变换 → `thm.lim-functor` 极限的函子性

**函子性。** $\varprojlim(1_{F})$ 与 $1_{\varprojlim F}$ 都满足 $\pi^{F}_{i}\circ(-) = \pi^{F}_{i}$，由唯一性二者相等。再设 $\beta:G\implies H$，则
$$\pi^{H}_{i}\circ\varprojlim\beta\circ\varprojlim\alpha=\beta_i\circ\pi^{G}_{i}\circ\varprojlim\alpha=\beta_i\circ\alpha_i\circ\pi^{F}_{i}.$$
这也是刻画 $\varprojlim(\beta\alpha)$ 的等式，由唯一性 $\varprojlim(\beta\alpha)=\varprojlim\beta\circ\varprojlim\alpha$。所以 $\varprojlim : \mathcal{C}^{I}\to\mathcal{C}$ 是函子。

在反范畴中应用同一论证，即得余极限的结论。∎
