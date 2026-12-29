# k-积保商与对角线判据
`imp.cg-kclosed-quotient` · 推出 · strong 边 · 根 `../`

`prop.cg-limits-colimits` 紧生成空间的极限与余极限 + `prop.weak-hausdorff-k-closed` 弱 Hausdorff 的对角线与等值集 + `prop.cg-product-quotient` 紧生成范畴的积保商 + `def.quotient-topology` 商拓扑 + `def.k-topology` k-开、k-闭与 k-拓扑 → `prop.cg-kclosed-quotient` k-闭等价关系与弱 Hausdorff 商

记 $Q=X/R$，$q:X\to Q$ 为商映射。由 `prop.cg-limits-colimits`，这个普通商空间紧生成。以下记 $A\boxtimes B=k(A\times B)$ 为范畴积。作为集合，
$$R=(q\boxtimes q)^{-1}(\Delta_Q),\qquad q\boxtimes q:X\boxtimes X\to Q\boxtimes Q.$$
若 $Q$ 弱 Hausdorff，由 `prop.weak-hausdorff-k-closed` 对角线在 $Q\boxtimes Q$ 中闭，故其逆像 $R$ 在 $X\boxtimes X$ 中闭。
反之，若 $R$ 在 $X\boxtimes X$ 中闭，由 `prop.cg-product-quotient`，$q\boxtimes\operatorname{id}_X$ 与 $\operatorname{id}_Q\boxtimes q$ 均为商映射，所以其复合 $q\boxtimes q$ 也是商映射。对角线的原像是闭集 $R$，故 

> 续见 proofs/imp.cg-kclosed-quotient.2.md
