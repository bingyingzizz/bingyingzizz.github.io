# imp.scalar-restriction-fg · implication · reviewed translation

def.finitely-generated-module + def.scalar-restriction + def.module ⇒ prop.scalar-restriction-fg

Expand each element in terms of the generators

Suppose $S=\sum_{i=1}^kf(R)s_i$ with $s_i\in S$ and $N=\sum_{j=1}^lSn_j$ with $n_j\in N$. Given $n\in N$, write $n=\sum_jt_jn_j$ with $t_j\in S$ and then $t_j=\sum_if(r_{ij})s_i$ with $r_{ij}\in R$. Since $N$ is an $S$-module,

$$n=\sum_{i,j}\bigl(f(r_{ij})s_i\bigr)n_j=\sum_{i,j}f(r_{ij})\,(s_in_j)=\sum_{i,j}r_{ij}\cdot(s_in_j),$$

where the last equality uses the $R$-action on $f_*N$. Thus the $kl$ elements $s_in_j$ generate $f_*N$ as an $R$-module. ∎

[Chinese original](./imp.scalar-restriction-fg.md)
