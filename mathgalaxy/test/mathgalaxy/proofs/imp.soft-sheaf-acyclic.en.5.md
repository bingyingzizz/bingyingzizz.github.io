# imp.soft-sheaf-acyclic · implication · draft translation

Let $(J_s,t_s)$ be a nonempty chain and $J=\bigcup_sJ_s$. Each $x\in E_J$ has an open neighborhood $W_x$ meeting only finitely many $F_\lambda$. Those finitely many whose indices lie in $J$ already lie in one $J_{s(x)}$ of the chain, so
$$W_x\cap E_J=W_x\cap E_{J_{s(x)}}.$$
Take on this relatively open subset the section $t_{s(x)}$. For two points $x,y$, assume without loss of generality $J_{s(x)}\subseteq J_{s(y)}$. Then $t_{s(y)}$ restricts to $E_{J_{s(x)}}$ as $t_{s(x)}$, so the two sections agree on $W_x\cap W_y\cap E_J$. By the sheaf condition they glue uniquely to $t\in\Gamma(E_J,B)$. On each $W_x$ it lifts $c$, and the same comparison shows $t|_{E_{J_s}}=t_s$ for each $s$ in the chain.

> continued in proofs/imp.soft-sheaf-acyclic.en.6.md
