# imp.splitting-field-stable-under-automorphisms · implication · draft translation

def.splitting-field + def.galois-group ⇒ lem.splitting-field-stable-under-automorphisms

Automorphisms permute the roots

In $E$ write $f=c\prod_i(x-\alpha_i)$. Since $\sigma$ fixes the coefficients of $f$, we have $f(\sigma(\alpha_i))=\sigma(f(\alpha_i))=0$. Substituting $\sigma(\alpha_i)$ into the factorization shows that it equals some $\alpha_j$, so $\sigma(\alpha_i)\in E$. Thus $\sigma^{-1}(E)$ contains $F$ and every $\alpha_i$. Since the roots generate the splitting field over the base field, $E\subseteq\sigma^{-1}(E)$, or equivalently $\sigma(E)\subseteq E$. Applying the same argument to the inverse automorphism gives equality.

> continued in proofs/imp.splitting-field-stable-under-automorphisms.en.2.md
