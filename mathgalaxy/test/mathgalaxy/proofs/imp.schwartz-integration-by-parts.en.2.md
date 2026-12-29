# imp.schwartz-integration-by-parts · implication · draft translation

By `lem.schwartz-integrable-bounded`, $f,f'\in L^1$, so $|f'g|,|fg'|$ are integrable. Apply `prop.integration-by-parts` to the real and imaginary parts, then turn the integrals into Lebesgue integrals using `prop.riemann-implies-lebesgue` to obtain
$$\int_{-M}^M f'g=[fg]_{-M}^M-\int_{-M}^M fg'.$$
Write $p_{0,1}(f)=\sup_x|xf(x)|$. The modulus of the boundary term is at most $2\|g\|_\infty p_{0,1}(f)/M\to0$. Both integrals are controlled by the stated integrable functions, so take the limit by `thm.dct`.

[Chinese original](./imp.schwartz-integration-by-parts.md)
