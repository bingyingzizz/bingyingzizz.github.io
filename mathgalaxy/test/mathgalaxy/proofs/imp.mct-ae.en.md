# imp.mct-ae · implication · draft translation

thm.mct + prop.nonnegative-integral-order ⇒ cor.mct-ae

Pointwise monotone convergence $\implies$ almost everywhere monotone convergence

Choose a measurable null set $N$ so that $f_n\uparrow f$ holds on its complement. Put $g_n=f_n\mathbf 1_{N^c}$ and $g=f\mathbf 1_{N^c}$, setting both to zero on $N$. Then $g_n\uparrow g$ holds everywhere. By `prop.nonnegative-integral-order`, altering values on a null set does not change the integrals. Apply `thm.mct` to obtain $\int f=\int g=\lim_n\int g_n=\lim_n\int f_n$.

[Chinese original](./imp.mct-ae.md)
