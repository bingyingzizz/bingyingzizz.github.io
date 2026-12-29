# imp.ac-equiv-criterion · implication · draft translation

**Constructing a quasi-inverse from both conditions.** Given $h:Y\to Z$, full faithfulness gives a unique $G(h):GY\to GZ$ satisfying
$$F(G(h))=\varepsilon_Z^{-1}h\varepsilon_Y.$$
When $h=1_Y$ the right-hand side is an identity arrow, and uniqueness gives $G(1_Y)=1_{GY}$. For $k:Z\to W$ we have
$$F(G(k)G(h))=\varepsilon_W^{-1}k\varepsilon_Z\varepsilon_Z^{-1}h\varepsilon_Y=F(G(kh)).$$
Faithfulness gives the composition law. Thus $G$ is a functor, and the defining equation rewritten as $h\varepsilon_Y=\varepsilon_ZFG(h)$ is precisely the naturality of $\varepsilon$.

> continued in proofs/imp.ac-equiv-criterion.en.4.md
