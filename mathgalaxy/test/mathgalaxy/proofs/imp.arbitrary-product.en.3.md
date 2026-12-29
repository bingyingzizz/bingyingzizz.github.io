# imp.arbitrary-product · implication · draft translation

**Separate out the product.** By `thm.product` the binary product $I\times U$ exists, and by `prop.power-set-existence` its power set is also a set. Within this power set use the separation axiom schema to select relations $R$ satisfying
$$\forall i\in I,\quad (\exists !\,x\in U,\ (i,x)\in R)\ \land\ (\forall y\in U,\ (i,y)\in R\to y\in A_i).$$
The first condition makes $R$ exactly the graph of a function from $I$ to $U$, and the second means its value at each $i$ belongs to $A_i$. Conversely, when $f(i)\in A_i$ for every index, a map $f:I\to U$ has a graph that is a subset of $I\times U$ and satisfies both conditions. By the definition of `def.indexed-product`, the set obtained is precisely the des

> continued in proofs/imp.arbitrary-product.en.4.md
