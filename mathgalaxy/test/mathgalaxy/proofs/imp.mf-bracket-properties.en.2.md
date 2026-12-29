# imp.mf-bracket-properties · implication · draft translation

**The bracket is a vector field.** Applying the product rule twice to $f,g\in C^\infty(M)$ gives
$$X(Y(fg))=X(f\,Yg+g\,Yf)=f\,X(Yg)+(Xf)(Yg)+g\,X(Yf)+(Xg)(Yf).$$
Interchanging $X,Y$ and subtracting cancels the products of first derivatives, yielding
$$[X,Y](fg)=f\,[X,Y]g+g\,[X,Y]f.$$
The operator $[X,Y]$ is real-linear and sends smooth functions to smooth functions, so it is a derivation of $C^\infty(M)$. By `prop.vector-field-derivation` it comes from a unique smooth vector field, also denoted $[X,Y]$.

**Coordinate formula.** In a chart, $X = \sum_{j}X^{j}\partial_{j}$ and $Y = \sum_{i}Y^{i}\partial_{i}$, so

> continued in proofs/imp.mf-bracket-properties.en.3.md
