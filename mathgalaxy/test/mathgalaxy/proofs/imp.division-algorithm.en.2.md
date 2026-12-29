# imp.division-algorithm · implication · draft translation

**Existence.** Let $n=\deg g$. If $f=0$, take $q=r=0$. For nonzero $f$, use strong induction on its degree, that is, apply induction to an upper bound on the degree. If $\deg f<\deg g$, take $q=0$ and $r=f$. Otherwise write $m=\deg f$ and denote the respective leading coefficients by $a_m,b_n$. Since $K$ is a field and $b_n\ne0$, we can set
$$c=a_m b_n^{-1},\qquad f_1=f-cx^{m-n}g.$$
The leading terms on the right cancel. If $f_1=0$, take $q=cx^{m-n}$ and $r=0$. This includes division of two nonzero constants. Otherwise $\deg f_1<m$, and induction gives $f_1=q_1g+r$ with $r=0$ or $\deg r<n$. Thus $f=(cx^{m-n}+q_1)g+r$.

> continued in proofs/imp.division-algorithm.en.3.md
