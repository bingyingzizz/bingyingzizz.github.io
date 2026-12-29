# imp.gauss-egregium · implication · draft translation

**The metric determines the connection form.** Apply `thm.gram-schmidt` orthonormalization with respect to the first fundamental form to the coordinate frame, and append the unit normal to obtain an adapted frame. By `lem.adapted-frame`, the tangential components give the dual coframe $\omega^1,\omega^2$. By `thm.structure-equations` and `prop.connection-antisymmetric`, along the surface we have
$$\mathrm d\omega^1=\omega^2\wedge\omega^1_{\ 2},\qquad
\mathrm d\omega^2=-\omega^1\wedge\omega^1_{\ 2}.$$
If $\omega^1_{\ 2}=a\omega^1+b\omega^2$, the two right-hand sides are respectively $-a\omega^1\wedge\omega^2$ and $-b\omega^1\wedge\omega^2$. The area form is nonzero, so $a,b$ are uniquely determined. 

> continued in proofs/imp.gauss-egregium.en.3.md
