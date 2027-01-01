# imp.hausdorff-reflective · implication · reviewed translation

**Identifying the quotient relation.** Every quotient map $q_R:X\to X/R$ is a continuous map to a Hausdorff space, so $x\sim y$ implies $(x,y)\in E$. Conversely, given a continuous map $f:X\to H$ into a Hausdorff space, let $R_f$ be its relation of lying in the same fiber. The induced injection $X/R_f\to H$ is continuous by `prop.quotient-continuity`, and pulling back disjoint open neighborhoods shows that $X/R_f$ is Hausdorff. Thus $R_f\in\mathcal R$, so $(x,y)\in E$ implies $f(x)=f(y)$. This proves that $E$ is the relation in the statement.

> continued in proofs/imp.hausdorff-reflective.en.3.md
