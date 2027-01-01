# 函子范畴的逐对象极限与余极限　`thm.functor-category-pointwise-limits`　·　续页（第 2 页）
[在星图里打开](../#n=thm.functor-category-pointwise-limits)　·　第 1 页 [nodes/thm.functor-category-pointwise-limits.md](./thm.functor-category-pointwise-limits.md)

## 陈述（续）
设 $\mathcal C,J$ 为小范畴，$\mathcal D$ 为局部小范畴。给定图 $F:J\to\operatorname{Fun}(\mathcal C,\mathcal D)$。若对每个 $X\in\mathcal C$，图 $F(-)(X)$ 在 $\mathcal D$ 中存在极限（分别为余极限），则 $F$ 在函子范畴中存在极限（分别为余极限），且可以逐对象计算：

$$ (\varprojlim_{j} F(j))(X)\cong\varprojlim_{j}F(j)(X),\qquad (\varinjlim_{j} F(j))(X)\cong\varinjlim_{j}F(j)(X). $$

每个同构只需对应一侧的存在性假设。特别地，若 $\mathcal D$ 具有所有 $J$ 形极限（分别为余极限），函子范畴也有它们，而且每个求值函子保持它们。

> 续见 [nodes/thm.functor-category-pointwise-limits.3.md](./thm.functor-category-pointwise-limits.3.md)
