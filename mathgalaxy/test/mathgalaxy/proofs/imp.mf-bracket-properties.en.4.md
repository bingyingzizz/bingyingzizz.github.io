# imp.mf-bracket-properties · implication · draft translation

This holds for every $f\in C^\infty(M)$ at every point in the chart. Both sides are the actions of tangent vectors at the point on $f$. By `prop.tangent-space-coordinates`, a tangent vector is uniquely determined by its point derivation, proving the desired coordinate formula.

**Leibniz rule.** For smooth functions $h$,
$$[X,fY]h = X\bigl(f\,Yh\bigr) - f\,Y(Xh) = (Xf)(Yh) + f\,X(Yh) - f\,Y(Xh) = (Xf)(Yh) + f\,[X,Y]h,$$
that is, $[X,fY] = (Xf)Y + f[X,Y]$. The commutator is skew-symmetric by definition, so $[fX,Y]=f[X,Y]-(Yf)X$. Replacing $Y$ by $gY$ and using the preceding identity gives
$$[fX,gY]=f\,[X,gY]-g(Yf)X=fg\,[X,Y]+f(Xg)\,Y-g(Yf)\,X.$$
∎

[Chinese original](./imp.mf-bracket-properties.md)
