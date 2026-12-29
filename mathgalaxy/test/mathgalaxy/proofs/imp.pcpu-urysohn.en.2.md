# imp.pcpu-urysohn · implication · draft translation

For each index apply `lem.urysohn`, then use `ax.choice` to choose continuous functions $g_i:X\to[0,1]$ simultaneously, equal to one on $\overline{O_i}$ and to zero on $X\setminus W_i$. Thus $\operatorname{supp}g_i\subseteq\overline{W_i}\subseteq V_i$. The original cover is locally finite and the support of each $g_i$ lies in its corresponding member. Consequently $s=\sum_i g_i$ is a finite sum near every point, hence continuous. Since $(O_i)$ covers $X$, we also have $s\ge1$. Define $\rho_i=g_i/s$. As $s>0$, the weight functions are continuous and nonnegative, with unchanged supports, and the family of supports remains locally finite. Their sum is one, so each weight is at most one. This is the required subordina

> continued in proofs/imp.pcpu-urysohn.en.3.md
