# imp.component-clopen · implication · draft translation

prop.connected-components + def.connected + def.clopen + def.chaus + prop.closed-closure-laws + prop.compact-hausdorff-normal + prop.compact-basic-operations ⇒ prop.component-clopen

Use normality to separate the two pieces of the intersection, then compactness to select a finite intersection

Let $\mathcal B_x$ be the family of subsets that are clopen containing $x$ and set $C:=\bigcap_{K\in\mathcal B_x}K$.

**$C(x) \subseteq C$.** For every clopen set $K$ containing $x$, the connected set $C(x)$ cannot meet both $K$ and its complement, since their restrictions to $C(x)$ would separate it. Since $x \in K$, we get $C(x) \subseteq K$. Intersect all such $K$.

> continued in proofs/imp.component-clopen.en.2.md
