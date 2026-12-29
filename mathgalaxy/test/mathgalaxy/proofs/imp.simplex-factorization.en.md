# imp.simplex-factorization · implication · draft translation

def.simplex-category + def.bijection ⇒ prop.simplex-factorization

Factor through the image, then successively merge adjacent points and omit missing positions

**Existence.** List the image of $f$ in increasing order as $y_0<y_1<\cdots<y_r$. Set $h(j)=y_j$, and define $p(x)$ by $f(x)=y_j$, for the unique $j$ satisfying this equality. The map $h$ is an order-preserving injection. Since $f$ is order-preserving, if $x\le x'$ then $y_{p(x)}\le y_{p(x')}$, so $p(x)\le p(x')$. Each $y_j$ is in the image, so $p$ is surjective, and $f=hp$.

> continued in proofs/imp.simplex-factorization.en.2.md
