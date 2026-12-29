# imp.retract-pi1-injective · implication · draft translation

def.retraction + prop.induced-homomorphism ⇒ prop.retract-pi1-injective

Applying induced homomorphisms to the retraction identity

Choose a retraction $r:X\to A$. By `def.retraction`, $r\circ i=\mathrm{id}_A$; in particular, $r(a)=a$. Thus both $i$ and $r$ send the basepoint $a$ to $a$. By the functoriality of `prop.induced-homomorphism`,
$$r_*\circ i_*=(r\circ i)_*=(\mathrm{id}_A)_*=\mathrm{id}_{\pi_1(A,a)}.$$
If $i_*(\xi)=i_*(\eta)$, applying $r_*$ to both sides gives $\xi=\eta$, so $i_*$ is injective. For every $\xi\in\pi_1(A,a)$, we have $r_*(i_*(\xi))=\xi$, so $r_*$ is surjective.

[Chinese original](./imp.retract-pi1-injective.md)
