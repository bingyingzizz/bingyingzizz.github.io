# imp.snake-lemma · implication · draft translation

**Constructing $\delta$.** Put $K = \ker c$ and $P = B \times_{C} K$, with projections $p : P \to B$ and $q : P \to K$. The map $g$ is epic, so by pullback stability $q$ is epic. By $g' b p = c g p = c\, i_{c} q = 0$, exactness of the bottom row at $B'$, and monicity of $f'$, there is a unique $\beta : P \to A'$ with $f' \beta = b p$. Suppose $t : T \to P$ satisfies $q t = 0$. Then $g p t = 0$, and by exactness of the top row at $B$, take an epimorphism $e:T'\to T$ such that $p t e = f s$. Hence $f' \beta t e = b f s = f' a s$, so after refinement $\beta t e = a s$, and thus $\pi_a\beta t e=0$. Cancel the epimorphism $e$ to obtain $\pi_a\beta t=0$. Therefore $\pi_{a} \beta$ vanishes on $\ker q$ and factors uniquely 

> continued in proofs/imp.snake-lemma.en.5.md
