# imp.cyclotomic-mod-p-factorization · implication · draft translation

**Degree of each factor.** From the monic irreducible factors of $\overline{\Phi_n}$ choose any one, $h$, and set $m=\deg h$. By `prop.poly-quotient-field-iff-irreducible`, $M=\mathbb F_p[X]/(h)$ is a field. By the construction of the quotient ring, the kernel of the natural projection is exactly the principal ideal $(h)$. Write the image of $X$ as $u$. Then the image of any polynomial $g$ is $g(u)$, so $g(u)=0$ if and only if $h\mid g$. In particular, $h(u)=0$, and hence $\overline{\Phi_n}(u)=0$. By `prop.cyclotomic-reduction-roots`, $u$ has in $M^\times$ order exactly $n$.

> continued in proofs/imp.cyclotomic-mod-p-factorization.en.3.md
