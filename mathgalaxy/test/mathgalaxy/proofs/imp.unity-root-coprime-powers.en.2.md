# imp.unity-root-coprime-powers · implication · draft translation

First take a prime $p\nmid n$. If $f(\eta^p)\ne0$, then $h(\eta^p)=0$, so $f\mid h(X^p)$ in $\mathbb Q[X]$. Both the dividend and the divisor are monic, so by the same lemma on integer coefficients the quotient also has integer coefficients. After reduction modulo $p$, use `prop.frobenius-endomorphism` and note that the Frobenius map fixes every integer multiple of $1$. This gives
$$\bar f\mid\bar h(X^p)=\bar h(X)^p.$$
The polynomial $\bar f$ is monic and its degree has not dropped, so it has a root in its splitting field, say $b$. The relation above forces $\bar h(b)=0$. Hence $b$ is a repeated root of $\bar f\bar h=X^n-1$, contradicting `prop.cyclotomic-reduction-roots`. Therefore $f(\eta^p)=0$

> continued in proofs/imp.unity-root-coprime-powers.en.3.md
