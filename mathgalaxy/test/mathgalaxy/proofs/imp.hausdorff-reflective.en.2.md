# imp.hausdorff-reflective · implication · draft translation

**Identify the quotient relation.** Each quotient map $q_R:X\to X/R$ is a continuous map into a Hausdorff space, so $x\sim y$ implies $(x,y)\in E$. Conversely, given a continuous map $f:X\to H$ into any Hausdorff space, let $R_f$ be its same-fiber relation. The induced injection $X/R_f\to H$ is continuous by `prop.quotient-continuity`, and pulling back disjoint open neighborhoods shows that $X/R_f$ is Hausdorff. Thus $R_f\in\mathcal R$ and $(x,y)\in E$ implies $f(x)=f(y)$. This proves that $E$ equals the relation in the statement.

> continued in proofs/imp.hausdorff-reflective.en.3.md
