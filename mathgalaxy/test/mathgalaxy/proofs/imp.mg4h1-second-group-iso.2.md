# 把同一个商映射限制到两个子群
`imp.mg4h1-second-group-iso` · 推出 · strong 边 · 根 `../`

`prop.quotient-group-construction` 商群乘法与自然投影 + `lem.group-hom-kernel-normal` 群同态的核是正规子群 + `prop.subgroup-test` 子群判据 + `thm.first-iso` 群的第一同构定理 → `thm.second-group-iso` 群的第二同构定理

这个原像含单位元，且其中任意两个元素 $x,y$ 满足 $\pi(xy^{-1})=\pi(x)\pi(y)^{-1}\in\pi(A)$，故由子群判据知 $AB\le G$。将投影限制到 $AB$ 后，像仍为 $\pi(A)$，核为 $B$。由核的正规性知 $B\trianglelefteq AB$。分别对两次限制应用群的第一同构定理，得到
$$A/(A\cap B)\cong\pi(A)\cong AB/B.$$

> 设 $A\le G$，$B\trianglelefteq G$。记 $AB=\{ab:a\in A,\ b\in B\}$。则 $AB\le G$，$B\trianglelefteq AB$，$A\cap B\trianglelefteq A$，且 $AB/B\cong A/(A\cap B)$。
