# imp.sylow · implication · draft translation

Suppose that the order of the finite group $G$ is $p^a m$, where $p$ is prime, $a$ is a nonnegative integer, $m$ is a positive integer, and $p\nmid m$. For any Sylow $p$-subgroup $P$, write $n_p=|\operatorname{Syl}_p(G)|$. Then
$$n_p=[G:N_G(P)],\qquad n_p\mid m,\qquad n_p\equiv1\pmod p.$$
In particular, $P$ is normal if and only if $n_p=1$.

The two conjugation actions use the same set. The action of the whole group $G$ counts the points in the orbit. Upon restricting to the action of $P$, the key is to identify the unique fixed point and then use `lem.p-group-fixed-count` to determine the residue of the total count modulo $p$. There is no need to know in advance whether $p$ divides the number of Sylow subgroups.

[Chinese original](./imp.sylow.md)
