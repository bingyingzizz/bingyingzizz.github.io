# imp.finite-set-laws · implication · draft translation

**Unions and products.** The previous paragraph shows that adding a new element to a finite set yields a finite set. If $X,Y$ are finite, then $Y\setminus X$ is finite. Inducting on its size, adding one element each time, shows $X\cup Y=X\cup(Y\setminus X)$ is finite. Now induct on the size of $Y$ to prove $X\times Y$ finite. When $Y=\emptyset$, the product is the empty set. If $Y=Y'\cup\{y\}$ with $y\notin Y'$, then $X\times Y=(X\times Y')\cup(X\times\{y\})$. The first part is finite by induction and the second equinumerous with $X$, so their union is finite.

> continued in proofs/imp.finite-set-laws.en.6.md
