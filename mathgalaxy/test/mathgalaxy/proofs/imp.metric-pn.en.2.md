# imp.metric-pn · implication (derived) · draft translation

For a nonempty closed set $F$, put $d_F(x)=\inf_{y\in F}d(x,y)$. The triangle inequality gives $d_F(x)\le d(x,x')+d_F(x')$; swapping the points gives $|d_F(x)-d_F(x')|\le d(x,x')$, so $d_F$ is continuous. By closedness, every point outside $F$ has an open ball disjoint from $F$, so $d_F$ is strictly positive there. Thus
$$F=\bigcap_{n\ge1}\{x:d_F(x)<1/n\}.$$
The empty set can also be written as a countable intersection of empty open sets, hence every closed set is a $G_\delta$ set.

> continued in proofs/imp.metric-pn.en.3.md
