# 向量场　`def.vector-field`　·　续页（第 2 页）
[在星图里打开](../#n=def.vector-field)　·　第 1 页 [nodes/def.vector-field.md](./def.vector-field.md)

## 陈述（续）
**在说什么**：在每一点各挑一个切向量，并挑得随点光滑，这就是光滑向量场。

设 $M$ 是光滑流形。$M$ 上的**向量场**是映射 $X : M \to TM$ 使 $\pi \circ X = \operatorname{id}_{M}$（每点给一个该点处的切向量）。若 $X$ 作为 $M \to TM$ 的映射光滑，称它是**光滑向量场**，全体记 $\mathfrak{X}(M)$。

在每张图卡 $(U,\varphi)$ 里写成

$$X\big|_{U} = \sum_{i=1}^{n} X^{i}\,\frac{\partial}{\partial x^{i}},\qquad X^{i} := \mathrm{d}x^{i}(X) ,$$

这些函数 $X^{i}$ 称为 $X$ 在该图卡中的**分量**。

$X$ **作用在函数上**给出新函数

$$(Xf)(p) := \mathrm{d}f_{p}\bigl(X_{p}\bigr) = \sum_{i} X^{i}(p)\,\frac{\partial f}{\partial x^{i}}(p).$$

> 续见 [nodes/def.vector-field.3.md](./def.vector-field.3.md)
