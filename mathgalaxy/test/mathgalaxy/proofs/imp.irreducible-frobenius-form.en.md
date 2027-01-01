# imp.irreducible-frobenius-form · implication · reviewed translation

cor.irreducible-inseparable + def.formal-derivative + def.irreducible-poly + prop.perfect-field-polynomial-criterion ⇒ thm.irreducible-frobenius-form

When the derivative vanishes, all exponents are divisible by $p$, allowing induction on the degree

**Existence.** Induct on $\deg f$. If $f'\ne0$, take $e=0$ and $g=f$. If $f'=0$, write $f=\sum_i c_ix^{i}$. Then $ic_i=0$, so whenever $p\nmid i$ we have $c_i=0$. Thus $f(x)=h(x^{p})$, where $h$ belongs to $F[x]$ and $1\le\deg h<\deg f$. A nontrivial factorization of $h$ would, upon substitution of $x^{p}$, give a nontrivial factorization of $f$, so $h$ is irreducible. Apply the induction hypothesis to $h$.

> continued in proofs/imp.irreducible-frobenius-form.en.2.md
