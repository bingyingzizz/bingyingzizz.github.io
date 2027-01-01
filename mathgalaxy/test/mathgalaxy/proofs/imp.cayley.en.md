# imp.cayley · implication · draft translation

prop.action-permutations + lem.group-hom-kernel-normal ⇒ thm.cayley

Embedding a group into the symmetric group on its underlying set by left multiplication

**Step 1: Left multiplication is an action.** Define $G\times G\to G$ by sending $(g,h)$ to $gh$. Then $e h = h$ and $(g_1g_2)h = g_1(g_2 h)$, so this is an action of $G$ on itself. By `prop.action-permutations`, the action corresponds to the homomorphism

$$\rho : G \to \operatorname{Sym}(G), \qquad g \mapsto (h \mapsto gh).$$

**Step 2: Each $\rho(g)$ is a bijection.** Its inverse is $h \mapsto g^{-1}h$.

> continued in proofs/imp.cayley.en.2.md
