# imp.universe-closure · implication · draft translation

Set $D=X\cup Y$. If $x\in X,y\in Y$, then $\{x\},\{x,y\}\subseteq D$, hence $(x,y)\in\mathcal P(\mathcal P(D))$. So the Cartesian product is a subset of this small set and remains small. By `def.function` a function is given by its graph, so $Y^X\subseteq\mathcal P(X\times Y)$ is small as well.

Now let $A\in U$ be infinite. The empty set is a subset of $A$ and hence small. From $n\in U$ obtain $n\cup\{n\}\in U$, so by induction each natural number is small. But gathering them into one small set requires a known small index set.

> continued in proofs/imp.universe-closure.en.3.md
