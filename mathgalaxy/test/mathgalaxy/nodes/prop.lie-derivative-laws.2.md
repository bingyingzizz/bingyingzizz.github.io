# Lie 导数的张量运算律与交换子公式　`prop.lie-derivative-laws`　·　续页（第 2 页）
[在星图里打开](../#n=prop.lie-derivative-laws)　·　第 1 页 [nodes/prop.lie-derivative-laws.md](./prop.lie-derivative-laws.md)

## 陈述（续）
设 $X,Y$ 为光滑向量场，$f$ 为光滑函数，$\omega$ 为光滑一形式，$T,S$ 为光滑张量场。则 $\mathcal L_XT$ 是与 $T$ 同型的光滑张量场，并且
- **函数**：$\mathcal{L}_{X}f = Xf$；
- **向量场**：$\mathcal{L}_{X}Y = [X,Y]$（`def.lie-bracket`）；
- **$1$-形式**：$(\mathcal{L}_{X}\omega)(Y) = X\bigl(\omega(Y)\bigr) - \omega\bigl([X,Y]\bigr)$；
- **张量积**：$\mathcal{L}_{X}(T\otimes S) = (\mathcal{L}_{X}T)\otimes S + T\otimes(\mathcal{L}_{X}S)$，且 $\mathcal{L}_{X}$ 与缩并交换。

于是 $\mathcal{L}_{X}$ 是张量代数上**次数 $0$ 的导子**，并满足

$$\mathcal{L}_{[X,Y]} = [\mathcal{L}_{X},\mathcal{L}_{Y}]$$

（括号给出导子的交换子）。

> 续见 [nodes/prop.lie-derivative-laws.3.md](./prop.lie-derivative-laws.3.md)
