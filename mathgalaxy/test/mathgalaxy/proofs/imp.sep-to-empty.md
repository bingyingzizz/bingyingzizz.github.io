# 分离给出空集，外延保证唯一性
`imp.sep-to-empty` · 推出 · strong 边 · 根 `../`

`ax.sep` 分离公理模式 + `ax.ext` 外延公理 → `thm.empty` 空集存在

取任意集合 $a$（一阶逻辑的论域非空，故这样的 $a$ 存在；在 ZF 中也可由无穷公理提供）。

取公式 $\varphi (x) :\equiv ( x \ne x )$，它是矛盾式。分离公理模式给出集合

$$B = \{ x \in a : x \ne x \}$$

对任意 $x$，$x \in B \leftrightarrow ( x \in a \wedge x \ne x )$ 的右侧恒为假，故 $B$ 不含任何元素。

设 $B'$ 也不含任何元素。则对每个 $x$，$x\in B$ 与 $x\in B'$ 都为假，所以 $x\in B\leftrightarrow x\in B'$。由外延公理 $B=B'$。这个唯一的集合记作 $\emptyset$。∎

> 「论域非空」是一阶逻辑对结构的约定，不属于 ZF 公理。若不用这个约定，可先由 `ax.inf` 取出一个集合再分离。无穷公理中的 $\emptyset\in I$ 展开为 $\exists e\in I\ \forall z\,(z\notin e)$，写下它不需要本定理，所以没有循环论证。
