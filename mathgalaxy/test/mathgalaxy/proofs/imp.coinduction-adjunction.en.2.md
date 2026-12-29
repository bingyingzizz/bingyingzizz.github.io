# imp.coinduction-adjunction · implication · draft translation

Conversely, given an $S$-linear map $g$, set $u_g(n)=g(n)(1)$. Restriction of scalars uses $f(r)n$ as the action of $r$, hence
$$u_g(f(r)n)=(f(r)\cdot g(n))(1)=g(n)(f(r))=r\,g(n)(1)=r\,u_g(n).$$

**Inverseness and naturality.** On one hand $g_u(n)(1)=u(n)$; on the other $u_g(tn)=(t\cdot g(n))(1)=g(n)(t)$. Thus the constructions are inverse and clearly preserve addition. For an $S$-linear $a:N'\to N$ and an $R$-linear $b:M\to M'$, $a(tn')=t\,a(n')$ shows that $b\circ u\circ a$ corresponds to $n'\mapsto b\circ g_u(a(n'))$. Hence the isomorphism is natural; this is the adjunction in `def.adjoint`.

> continued in proofs/imp.coinduction-adjunction.en.3.md
