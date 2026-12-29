# imp.lagrange-inversion · implication · draft translation

Write $H(w(x))=\sum_{m\ge0}c_mx^m$. Substituting $x=f(t)$ gives $H(t)=\sum_mc_mf(t)^m$. Since $f(0)=0$, differentiate term by term using the chain rule for formal power series and multiply by $\varphi(t)^n=t^nf(t)^{-n}$ to obtain
$$H'(t)\varphi(t)^n=\sum_{m\ge1}m\,c_m\,t^n f^{m-n-1}f'\quad\in K((t)).$$
Here $K((t))$ allows finitely many negative powers. For Laurent monomials we still set $D(t^j)=jt^{j-1}$. The product rule follows by comparing coefficients since each coefficient receives only finitely many contributions. Differentiating $ff^{-1}=1$ gives $D(f^{-1})=-f^{-2}Df$. Applying the product rule to positive integral powers of $f^{-1}$ then gives the differentiation formula for negative integral powers. The 

> continued in proofs/imp.lagrange-inversion.en.8.md
