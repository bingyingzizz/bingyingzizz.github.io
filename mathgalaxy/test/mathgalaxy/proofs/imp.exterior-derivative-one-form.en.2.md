# imp.exterior-derivative-one-form · implication · reviewed translation

The values of both sides at a point involve only data near that point, so the identity can be verified in a single chart. Write $\theta=\sum_ia_i\,\mathrm dx^i$, and set $X^i=Xx^i$ and $Y^i=Yx^i$. By `prop.exterior-derivative-manifold`, $\mathrm d\theta=\sum_i\mathrm da_i\wedge\mathrm dx^i$, so
$$\mathrm d\theta(X,Y)=\sum_i\bigl((Xa_i)Y^i-(Ya_i)X^i\bigr).$$
On the other hand, $\theta(Y)=\sum_ia_iY^i$ and $\theta(X)=\sum_ia_iX^i$. Differentiating each and subtracting,
$$X(\theta(Y))-Y(\theta(X))=\sum_i\bigl((Xa_i)Y^i-(Ya_i)X^i\bigr)+\sum_ia_i\bigl(XY^i-YX^i\bigr).$$
By `prop.lie-bracket-coordinate`, $[X,Y]$ is a vector field whose $i$-th component is 

> continued in proofs/imp.exterior-derivative-one-form.en.3.md
