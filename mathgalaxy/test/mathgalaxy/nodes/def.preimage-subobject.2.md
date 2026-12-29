# 子对象的原像　`def.preimage-subobject`　·　续页（第 2 页）
[在星图里打开](../#n=def.preimage-subobject)　·　第 1 页 [nodes/def.preimage-subobject.md](./def.preimage-subobject.md)

## 陈述（续）
设 $f : X^{\prime} \to X$ 是态射，$Y \rightarrowtail X$ 是 $X$ 的子对象（见 `def.subobject`）。$Y$ 沿 $f$ 的**原像**是纤维积

$$f^{-1}(Y) := Y \times_{X} X^{\prime} \;\longrightarrow\; X^{\prime} ,$$

连同到 $X^{\prime}$ 的投影（若纤维积存在）。它满足泛性：对任意 $g : T \to X^{\prime}$，若 $f \circ g$ 分解过 $Y \rightarrowtail X$，则 $g$ 唯一地分解过 $f^{-1}(Y) \to X^{\prime}$。

在 $\mathbf{Set}$ 中，$f^{-1}(Y) = \{\, x \in X^{\prime} : f(x) \in Y \,\}$，即通常的集合原像。

> 续见 [nodes/def.preimage-subobject.3.md](./def.preimage-subobject.3.md)
