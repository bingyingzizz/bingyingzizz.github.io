# imp.closed-cover-mayer-vietoris · implication · draft translation

We must check that the resulting arrows are restrictions. By `thm.pushforward-enough-injectives` take an injective resolution $F\to I^\bullet$ and a quasi-isomorphism $i_k^{-1}I^\bullet\to J^\bullet$, where $J^\bullet$ is bounded below and injective termwise. Then $i_{k*}J^\bullet$ is an injective resolution of $i_{k*}(F|_{Z_k})$, and the adjoint map $I^\bullet\to i_{k*}J^\bullet$ extends the unit. Taking global sections yields $\Gamma(X,I^\bullet)\to\Gamma(Z_k,J^\bullet)$, precisely the pullback in `prop.cohomology-functoriality` along $i_k$. The same holds for $Z_{12}\subseteq Z_k$.

> continued in proofs/imp.closed-cover-mayer-vietoris.en.6.md
