# imp.related-vector-fields · implication · draft translation

**(2)** Apply (1) twice to $f\in C^\infty(M)$ to obtain
$$X_1\bigl(X_2(f\circ F)\bigr)=X_1\bigl((Y_2f)\circ F\bigr)=\bigl(Y_1(Y_2f)\bigr)\circ F.$$
Interchange the indices and subtract, giving $[X_1,X_2](f\circ F)=\bigl([Y_1,Y_2]f\bigr)\circ F$. By `prop.lie-bracket-coordinate` both brackets are smooth vector fields; another application of (1) proves the claim.

**(3)** The chain rule gives $(F\circ\gamma)'(t)=\mathrm dF_{\gamma(t)}(\dot\gamma(t))=\mathrm dF_{\gamma(t)}(X_{\gamma(t)})=Y_{F(\gamma(t))}$.

> continued in proofs/imp.related-vector-fields.en.4.md
