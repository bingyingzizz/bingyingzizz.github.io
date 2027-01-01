# dep.eulerchar-eulercharnonor · implication · reviewed translation

def.nonorientable-genus + ex.projective-plane + prop.eulerchar-connected-sum ⇒ prop.eulerchar-nonorientable

Induction on the number of crosscaps

By `ex.projective-plane`, the real projective plane has Euler characteristic one. By `prop.eulerchar-connected-sum`, each additional projective plane changes the Euler characteristic by $1-2=-1$. More generally, for any parenthesization, $k$ factors require $k-1$ gluings in total, so the resulting Euler characteristic is $k-2(k-1)=2-k$. If there is another representation, it must also have $2-\chi(S)$ factors, so this number is also the minimum in the definition.

Thus the number of crosscaps is independent of the chosen presentation.

[Chinese original](./dep.eulerchar-eulercharnonor.md)
