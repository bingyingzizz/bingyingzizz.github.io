# imp.mv-euler-additivity · implication · draft translation

thm.mv-homology + prop.abelian-group-rank-sum + prop.abelian-group-rank-additivity ⇒ prop.mv-euler-additivity

Decompose the long exact sequence into short exact sequences and take alternating rank sums

The interior of an open set is itself, so use Mayer–Vietoris. For $p\ge0$ define
$$G_{3p}=H_p(X),\qquad G_{3p+1}=H_p(U)\oplus H_p(V),\qquad G_{3p+2}=H_p(U\cap V),$$
Then the arrows of the long exact sequence are $G_j\to G_{j-1}$, with $G_{-1}=0$. Let $I_j\subseteq G_{j-1}$ denote the image of arrow $G_j\to G_{j-1}$, and $I_0=0$. Exactness identifies the kernel of $G_j\to G_{j-1}$ with $I_{j+1}$, giving short exact sequences
$$0\to I_{j+1}\to G_j\to I_j\to0.$$

> continued in proofs/imp.mv-euler-additivity.en.2.md
