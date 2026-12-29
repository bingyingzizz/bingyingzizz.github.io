# 泛箭头　`def.universal-arrow`　·　续页（第 2 页）
[在星图里打开](../#n=def.universal-arrow)　·　第 1 页 [nodes/def.universal-arrow.md](./def.universal-arrow.md)

## 陈述（续）
设 $G:\mathcal D\to\mathcal C$ 是函子，$X\in\mathcal C$。**从 $X$ 到 $G$ 的泛箭头**是一个对象 $L\in\mathcal D$ 连同态射 $\eta:X\to G(L)$，使得对每个 $Y\in\mathcal D$ 与每个 $f:X\to G(Y)$，存在唯一的 $u:L\to Y$ 满足
$$G(u)\,\eta=f.$$
等价地，$(L,\eta)$ 是逗号范畴 $X\downarrow G$ 的始对象。

对偶地，设 $F:\mathcal C\to\mathcal D$ 是函子，$Y\in\mathcal D$。**从 $F$ 到 $Y$ 的泛箭头**是一个对象 $R\in\mathcal C$ 连同态射 $\varepsilon:F(R)\to Y$，使得对每个 $X\in\mathcal C$ 与每个 $g:F(X)\to Y$，存在唯一的 $v:X\to R$ 满足
$$\varepsilon\,F(v)=g.$$
等价地，$(R,\varepsilon)$ 是逗号范畴 $F\downarrow Y$ 的终对象。

> 续见 [nodes/def.universal-arrow.3.md](./def.universal-arrow.3.md)
