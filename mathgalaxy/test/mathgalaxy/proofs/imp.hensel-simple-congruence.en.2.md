# imp.hensel-simple-congruence · implication · draft translation

When $n=1$ the prescribed residue class itself is the unique solution. For the unique class modulo $p^n$, choose a representative $a_n$. Each class above it modulo $p^{n+1}$ has the form $a_n+p^nt$ with $t\bmod p$ unique. Expanding each monomial of $f\in\mathbb Z[X]$ by the binomial theorem gives
$$f(a_n+p^nt)\equiv f(a_n)+p^ntf'(a_n)\pmod{p^{n+1}},$$
where, by definition of the formal derivative, $f'=\sum_{i\ge1}ic_iX^{i-1}$, since every term of order at least $2$ is divisible by $p^{2n}$ and $2n\ge n+1$.

> continued in proofs/imp.hensel-simple-congruence.en.3.md
