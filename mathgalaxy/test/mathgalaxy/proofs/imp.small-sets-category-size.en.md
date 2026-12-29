# imp.small-sets-category-size · implication · draft translation

prop.universe-closure + thm.noself ⇒ prop.small-sets-category-size

Compute the object set, the morphism set and each Hom set separately

Fix $X,Y\in U$. By `prop.universe-closure`, $\operatorname{Hom}(X,Y)=Y^X\in U$, giving local smallness. The set of all objects is exactly $U$, while `thm.noself` gives $U\notin U$, so the whole category is not small.

If $U\in V$, the object set is already $V$-small. Encode each morphism by a triple $(X,Y,f)$ retaining source and target. By $f\in Y^X\in U$ and transitivity $f\in U$. Thus all morphisms form a subset of $(U\times U)\times U$. Apply the same closure in $V$ to see that the morphism set is also $V$-small.

[Chinese original](./imp.small-sets-category-size.md)
