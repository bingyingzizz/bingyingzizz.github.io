# imp.group-order-pq-normal-sylow · implication · draft translation

prop.sylow-existence + thm.sylow ⇒ prop.group-order-pq-normal-sylow

Prove uniqueness using divisibility and congruence conditions on Sylow counts

By existence of Sylow subgroups, each prime divisor of the group order has at least one corresponding Sylow subgroup. Let $n_q$ denote the number of Sylow $q$-subgroups. By the Sylow theorem, $n_q$ divides $p$ and $n_q\equiv1\pmod q$. If $n_q=p$, then $q$ divides $p-1$, contradicting $0<p-1<q$. Hence $n_q=1$.

The unique Sylow $q$-subgroup is invariant under conjugation, hence normal; its order $q$ satisfies $1<q<pq$, so $G$ is not simple.

> continued in proofs/imp.group-order-pq-normal-sylow.en.2.md
