# imp.james-banach-alaoglu · implication · draft translation

**Reflexivity implies norm attainment.** Suppose $X$ is reflexive. By `prop.reflexive-weak-compact`, $B_X$ is weakly compact. For $\varphi\in X^*$, the map $x\mapsto\operatorname{Re}\varphi(x)$ is continuous for `def.weak-topology`, so attains its maximum. Indeed, if its supremum were $M$ but were not attained, the open sets where the value is less than $M-1/n$ would increase with $n$ and cover the ball. A finite subcover would give an upper bound strictly less than $M$, a contradiction. The ball is invariant under multiplication by scalars of modulus one, so this maximum equals $\sup_{x\in B_X}|\varphi(x)|=\|\varphi\|$. At a maximizing point, $|\varphi(x)|\le\|\varphi\|$ also forces 

> continued in proofs/imp.james-banach-alaoglu.en.3.md
