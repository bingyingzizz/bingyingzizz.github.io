# 拼接自然性方块，并把分量族编码成函数
`imp.natural-composition` · 推出 · strong 边 · 根 `../`

`def.natural-transformation` 自然变换 + `def.universe` Grothendieck 宇宙 + `prop.universe-closure` 小集合的封闭性 → `prop.natural-composition` 自然变换的复合与大小

固定宇宙 $U$。若 $I=\operatorname{Ob}(\mathcal C)\in U$，且每个 $A_X=\operatorname{Hom}_{\mathcal D}(F(X),G(X))$ 属于 $U$，则 $A=\bigcup_{X\in I}A_X$ 按宇宙的取并公理也属于 $U$。每个自然变换由函数 $I\to A$ 唯一确定，只须要求各值属于相应的 $A_X$ 并满足自然性。因此自然变换全体是函数集 $A^I$ 的子集，按 `prop.universe-closure` 仍小。还可以把这个子集看成小积 $\prod_{X\in I}A_X$ 中满足自然性条件的分量族。
