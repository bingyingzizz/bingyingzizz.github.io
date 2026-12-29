# imp.normal-locally-closed · implication · draft translation

def.normal-space + def.neighborhood-basis + prop.closed-closure-laws ⇒ prop.normal-locally-closed

Separating a singleton from the complement of an open neighborhood

Fix a point $x$ and a neighborhood $U$ of that point. Use the definition of neighborhood to choose an open set $V$ with $x\in V\subseteq U$. Singletons are closed in a normal space, so $\{x\}$ and $X\setminus V$ are disjoint closed sets. Normality gives disjoint open sets $W,O$ containing them respectively. The closed set $X\setminus O$ contains $W$, hence also $\overline W$, so
$$x\in W\subseteq\overline W\subseteq X\setminus O\subseteq V\subseteq U.$$
Thus $\overline W$ is a closed neighborhood contained in $U$.

[Chinese original](./imp.normal-locally-closed.md)
